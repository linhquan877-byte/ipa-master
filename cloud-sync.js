import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut
} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {
  doc,
  getDocFromServer,
  getFirestore,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc
} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';

export const OperationType = Object.freeze({
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write'
});

let app = null;
let auth = null;
let db = null;
let unsubDoc = null;
let hasCloudDoc = false;
let initialized = false;
let syncTimer = null;
let pendingReplace = false;
let writingNow = false;
let queuedWrite = false;
let hooks = null;

const state = {
  ready: false,
  user: null,
  status: 'idle', // idle | signing_in | syncing | synced | offline | error
  message: '',
  lastSyncedAt: '',
  showOpenInBrowser: false,
  standaloneUrl: ''
};

function getStandaloneUrl() {
  const u = new URL(window.location.href);
  if (u.hostname === '127.0.0.1') u.hostname = 'localhost';
  return u.toString();
}

function notify() {
  try {
    hooks?.onStatus?.({
      ...state,
      user: state.user ? { ...state.user } : null
    });
  } catch (err) {
    console.error('Cloud sync UI callback error:', err);
  }
}

export function handleFirestoreError(error, operationType, path) {
  const u = auth?.currentUser || null;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid ?? null,
      email: u?.email ?? null,
      emailVerified: u?.emailVerified ?? null,
      isAnonymous: u?.isAnonymous ?? null,
      tenantId: u?.tenantId ?? null,
      providerInfo:
        u?.providerData?.map((p) => ({
          providerId: p.providerId ?? null,
          email: p.email ?? null
        })) || []
    }
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

function clampInt(v, max = 1000000) {
  const n = Math.trunc(Number(v) || 0);
  return Math.max(0, Math.min(max, n));
}

function sanitizePayload(raw, uid, displayName) {
  const done = [...new Set((Array.isArray(raw.done) ? raw.done : []).filter((i) => Number.isInteger(i) && i >= 0 && i < 44))]
    .sort((a, b) => a - b)
    .slice(0, 44);
  const days = [...new Set((Array.isArray(raw.days) ? raw.days : []).filter((d) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)))]
    .sort()
    .slice(-365);
  const attempts = clampInt(raw.attempts, 1000000);
  const correct = Math.min(attempts, clampInt(raw.correct, 1000000));
  const detailObj = {
    skills: raw.skills && typeof raw.skills === 'object' ? raw.skills : {},
    checks: raw.checks && typeof raw.checks === 'object' ? raw.checks : {},
    topics: raw.topics && typeof raw.topics === 'object' ? raw.topics : {},
    reviews: raw.reviews && typeof raw.reviews === 'object' ? raw.reviews : {},
    dictation: raw.dictation && typeof raw.dictation === 'object' ? raw.dictation : { missed: [], mastered: [], solved: 0 }
  };
  let skillsJson = JSON.stringify(detailObj);
  if (skillsJson.length > 32000) {
    skillsJson = JSON.stringify({
      skills: detailObj.skills,
      checks: detailObj.checks,
      topics: detailObj.topics,
      reviews: {},
      dictation: detailObj.dictation
    });
  }
  if (skillsJson.length > 32000) {
    skillsJson = JSON.stringify({ skills: {}, checks: detailObj.checks, topics: detailObj.topics, reviews: {}, dictation: detailObj.dictation });
  }
  const rawRate = Number(raw.voiceRate);
  const voiceRate = Number.isFinite(rawRate) ? Math.round(Math.max(0.5, Math.min(1.5, rawRate)) * 100) / 100 : 0.95;
  const savedWords = [...new Set(
    (Array.isArray(raw.savedWords) ? raw.savedWords : [])
      .filter((w) => typeof w === 'string' && w.trim().length > 0)
      .map((w) => w.trim().toLowerCase().slice(0, 60))
  )].slice(0, 200);

  return {
    ownerId: String(uid).slice(0, 128),
    displayName: String(displayName || 'Người học').trim().slice(0, 100),
    schemaVersion: 1,
    done,
    days,
    attempts,
    correct,
    skillsJson,
    voiceRate,
    savedWords
  };
}

function parseCloudDoc(data) {
  let details = { skills: {}, checks: {}, topics: {}, reviews: {}, dictation: { missed: [], mastered: [], solved: 0 } };
  try {
    const parsed = JSON.parse(typeof data.skillsJson === 'string' ? data.skillsJson : '{}');
    if (parsed && typeof parsed === 'object') {
      details = {
        skills: parsed.skills && typeof parsed.skills === 'object' ? parsed.skills : {},
        checks: parsed.checks && typeof parsed.checks === 'object' ? parsed.checks : {},
        topics: parsed.topics && typeof parsed.topics === 'object' ? parsed.topics : {},
        reviews: parsed.reviews && typeof parsed.reviews === 'object' ? parsed.reviews : {},
        dictation: parsed.dictation && typeof parsed.dictation === 'object' ? parsed.dictation : { missed: [], mastered: [], solved: 0 }
      };
    }
  } catch {
    // Ignore malformed JSON and keep defaults.
  }
  return {
    done: Array.isArray(data.done) ? data.done : [],
    days: Array.isArray(data.days) ? data.days : [],
    attempts: clampInt(data.attempts, 1000000),
    correct: clampInt(data.correct, 1000000),
    skills: details.skills,
    checks: details.checks,
    topics: details.topics,
    reviews: details.reviews,
    dictation: details.dictation,
    voiceRate: Number.isFinite(Number(data.voiceRate)) ? Number(data.voiceRate) : 0.95,
    savedWords: Array.isArray(data.savedWords) ? data.savedWords : []
  };
}

function formatClock(ts) {
  try {
    const d = ts?.toDate ? ts.toDate() : new Date();
    return d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

function mergeSnapshots(localData, cloudData) {
  const done = [...new Set([...(localData.done || []), ...(cloudData.done || [])])].sort((a, b) => a - b);
  const days = [...new Set([...(localData.days || []), ...(cloudData.days || [])])].sort().slice(-365);
  const attempts = Math.max(clampInt(localData.attempts), clampInt(cloudData.attempts));
  const correct = Math.min(attempts, Math.max(clampInt(localData.correct), clampInt(cloudData.correct)));

  const skills = {};
  for (let i = 0; i < 44; i++) {
    for (const k of ['recognition', 'listen']) {
      const a = localData.skills?.[i]?.[k];
      const b = cloudData.skills?.[i]?.[k];
      if (!a && !b) continue;
      if (a && !b) {
        skills[i] ??= {};
        skills[i][k] = a;
      } else if (!a && b) {
        skills[i] ??= {};
        skills[i][k] = b;
      } else {
        const pick = (a.n || 0) > (b.n || 0) || ((a.n || 0) === (b.n || 0) && (a.last || '') >= (b.last || '')) ? a : b;
        skills[i] ??= {};
        skills[i][k] = pick;
      }
    }
  }

  const mergeBench = (la = {}, ca = {}, limit = 44) => {
    const out = {};
    for (let i = 0; i < limit; i++) {
      const a = la?.[i];
      const b = ca?.[i];
      if (!a && !b) continue;
      if (a && !b) out[i] = a;
      else if (!a && b) out[i] = b;
      else if (a.passed && !b.passed) out[i] = a;
      else if (!a.passed && b.passed) out[i] = b;
      else out[i] = (a.date || '') >= (b.date || '') ? a : b;
    }
    return out;
  };

  const reviews = {};
  for (let i = 0; i < 44; i++) {
    const v = Math.max(clampInt(localData.reviews?.[i]), clampInt(cloudData.reviews?.[i]));
    if (v) reviews[i] = v;
  }

  const ld = localData.dictation || {};
  const cd = cloudData.dictation || {};
  const masteredSet = new Set([...(Array.isArray(ld.mastered) ? ld.mastered : []), ...(Array.isArray(cd.mastered) ? cd.mastered : [])]);
  const missedSet = new Set([...(Array.isArray(ld.missed) ? ld.missed : []), ...(Array.isArray(cd.missed) ? cd.missed : [])]);
  for (const id of masteredSet) missedSet.delete(id);
  const dictation = {
    missed: [...missedSet].slice(0, 300),
    mastered: [...masteredSet].slice(0, 800),
    solved: Math.max(clampInt(ld.solved), clampInt(cd.solved))
  };

  const savedWords = [...new Set([...(localData.savedWords || []), ...(cloudData.savedWords || [])])].slice(0, 200);

  return {
    done,
    days,
    attempts,
    correct,
    skills,
    checks: mergeBench(localData.checks, cloudData.checks, 44),
    topics: mergeBench(localData.topics, cloudData.topics, 9),
    reviews,
    dictation,
    voiceRate: cloudData.voiceRate || localData.voiceRate || 0.95,
    savedWords
  };
}

function fingerprintsMatch(a, b) {
  return (
    JSON.stringify(a.done) === JSON.stringify(b.done) &&
    JSON.stringify(a.days) === JSON.stringify(b.days) &&
    a.attempts === b.attempts &&
    a.correct === b.correct &&
    a.skillsJson === b.skillsJson &&
    a.voiceRate === b.voiceRate &&
    JSON.stringify(a.savedWords) === JSON.stringify(b.savedWords)
  );
}

async function writeProgressNow() {
  if (!db || !auth?.currentUser || !hooks?.getSnapshot) return false;
  if (writingNow) {
    queuedWrite = true;
    return true;
  }
  writingNow = true;
  const user = auth.currentUser;
  const path = `learnerProgress/${user.uid}`;
  const ref = doc(db, 'learnerProgress', user.uid);
  const raw = hooks.getSnapshot();
  const payload = sanitizePayload(raw, user.uid, user.displayName || user.email || 'Người học');

  state.status = 'syncing';
  state.message = 'Đang đồng bộ tiến độ…';
  notify();

  try {
    if (hasCloudDoc) {
      const { ownerId, ...mutableFields } = payload;
      await updateDoc(ref, {
        ...mutableFields,
        updatedAt: serverTimestamp()
      });
    } else {
      await setDoc(ref, {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      hasCloudDoc = true;
    }
    state.status = 'synced';
    state.message = 'Đã đồng bộ lên tài khoản Google';
    state.lastSyncedAt = formatClock(null);
    state.showOpenInBrowser = false;
    notify();
    return true;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes('Missing or insufficient permissions') || err?.code === 'permission-denied') {
      state.status = 'error';
      state.message = 'Không đủ quyền lưu dữ liệu. Vui lòng đăng nhập lại.';
      notify();
      handleFirestoreError(err, hasCloudDoc ? OperationType.UPDATE : OperationType.CREATE, path);
    }
    if (msg.includes('not-found') || err?.code === 'not-found') {
      hasCloudDoc = false;
      try {
        await setDoc(ref, {
          ...payload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
        hasCloudDoc = true;
        state.status = 'synced';
        state.message = 'Đã đồng bộ lên tài khoản Google';
        state.lastSyncedAt = formatClock(null);
        notify();
        return true;
      } catch (retryErr) {
        state.status = 'error';
        state.message = 'Chưa đồng bộ được, dữ liệu vẫn an toàn trên thiết bị.';
        notify();
        handleFirestoreError(retryErr, OperationType.CREATE, path);
      }
    }
    state.status = navigator.onLine ? 'error' : 'offline';
    state.message = navigator.onLine
      ? 'Tạm chưa đồng bộ được, sẽ thử lại khi có thay đổi.'
      : 'Đang mất mạng — tiến độ sẽ đồng bộ khi kết nối lại.';
    notify();
    return false;
  } finally {
    writingNow = false;
    if (queuedWrite) {
      queuedWrite = false;
      scheduleSync(false);
    }
  }
}

export function scheduleSync(replaceCloud = false) {
  if (!auth?.currentUser) return;
  if (replaceCloud) pendingReplace = true;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    syncTimer = null;
    pendingReplace = false;
    writeProgressNow().catch(() => {});
  }, replaceCloud ? 150 : 750);
}

async function attachUserSync(user) {
  unsubDoc?.();
  unsubDoc = null;
  hasCloudDoc = false;
  if (!user || !db) return;

  const path = `learnerProgress/${user.uid}`;
  const ref = doc(db, 'learnerProgress', user.uid);

  state.status = 'syncing';
  state.message = 'Đang kiểm tra dữ liệu đã lưu…';
  notify();

  try {
    const initialSnap = await getDocFromServer(ref);
    if (auth.currentUser?.uid !== user.uid) return;

    const localRaw = hooks?.getSnapshot ? hooks.getSnapshot() : {};
    const localSan = sanitizePayload(localRaw, user.uid, user.displayName || user.email);

    if (initialSnap.exists()) {
      hasCloudDoc = true;
      const cloudData = parseCloudDoc(initialSnap.data());
      const merged = mergeSnapshots(localRaw, cloudData);
      const mergedSan = sanitizePayload(merged, user.uid, user.displayName || user.email);
      const cloudSan = sanitizePayload(cloudData, user.uid, user.displayName || user.email);

      hooks?.applySnapshot?.(merged);
      state.lastSyncedAt = formatClock(initialSnap.data()?.updatedAt);

      if (!fingerprintsMatch(mergedSan, cloudSan)) {
        await writeProgressNow();
      } else {
        state.status = 'synced';
        state.message = 'Đã đồng bộ tài khoản Google';
        notify();
      }
    } else {
      hasCloudDoc = false;
      await writeProgressNow();
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (msg.includes('the client is offline')) {
      console.error('Cloud sync connectivity check: client is offline. Verify network and configuration.');
      state.status = 'offline';
      state.message = 'Đang ngoại tuyến — sẽ tự đồng bộ khi có mạng.';
      notify();
    } else if (msg.includes('Missing or insufficient permissions') || err?.code === 'permission-denied') {
      state.status = 'error';
      state.message = 'Không thể truy cập dữ liệu đồng bộ. Vui lòng thử lại.';
      notify();
      handleFirestoreError(err, OperationType.GET, path);
    } else {
      state.status = 'error';
      state.message = 'Tạm chưa tải được dữ liệu đồng bộ.';
      notify();
    }
  }

  if (auth.currentUser?.uid !== user.uid) return;

  unsubDoc = onSnapshot(
    ref,
    (snap) => {
      if (!snap.exists()) {
        hasCloudDoc = false;
        return;
      }
      hasCloudDoc = true;
      if (snap.metadata.hasPendingWrites || writingNow || pendingReplace) return;
      const cloudData = parseCloudDoc(snap.data());
      const localRaw = hooks?.getSnapshot ? hooks.getSnapshot() : {};
      const localSan = sanitizePayload(localRaw, user.uid, user.displayName || user.email);
      const cloudSan = sanitizePayload(cloudData, user.uid, user.displayName || user.email);
      if (!fingerprintsMatch(localSan, cloudSan)) {
        hooks?.applySnapshot?.(cloudData);
      }
      state.status = 'synced';
      state.message = 'Đã đồng bộ tự động';
      state.lastSyncedAt = formatClock(snap.data()?.updatedAt);
      notify();
    },
    (err) => {
      state.status = 'error';
      state.message = 'Mất kết nối đồng bộ thời gian thực.';
      notify();
      if (String(err?.message || '').includes('Missing or insufficient permissions') || err?.code === 'permission-denied') {
        handleFirestoreError(err, OperationType.GET, path);
      }
    }
  );
}

export async function signInWithGoogle(syncAfter = true) {
  if (!auth) {
    await initCloudSync(hooks);
  }
  if (!auth) {
    state.status = 'error';
    state.message = 'Dịch vụ đăng nhập chưa sẵn sàng. Hãy tải lại trang.';
    notify();
    return null;
  }

  const standaloneUrl = getStandaloneUrl();
  if (window.location.hostname === '127.0.0.1') {
    window.location.replace(standaloneUrl);
    return null;
  }

  state.standaloneUrl = standaloneUrl;
  state.showOpenInBrowser = window.self !== window.top;
  state.status = 'signing_in';
  state.message = 'Đang mở cửa sổ đăng nhập Google…';
  notify();

  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const cred = await signInWithPopup(auth, provider);
    state.showOpenInBrowser = false;
    if (syncAfter && cred?.user) {
      scheduleSync(false);
    }
    return cred?.user || null;
  } catch (err) {
    const code = err?.code || '';
    const popupIssue = [
      'auth/popup-blocked',
      'auth/popup-closed-by-user',
      'auth/cancelled-popup-request',
      'auth/unauthorized-domain'
    ].includes(code);
    state.showOpenInBrowser = popupIssue || window.self !== window.top;
    state.standaloneUrl = standaloneUrl;
    state.status = 'error';
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      state.message = 'Bạn đã đóng cửa sổ đăng nhập. Bấm thử lại hoặc mở trong tab mới.';
    } else if (code === 'auth/popup-blocked') {
      state.message = 'Trình duyệt đã chặn cửa sổ đăng nhập. Hãy cho phép popup hoặc mở trong tab mới.';
    } else if (code === 'auth/unauthorized-domain') {
      state.message = 'Tên miền này chưa được cấp quyền đăng nhập. Hãy mở bản web chính thức hoặc tải lại sau 1 phút.';
    } else {
      state.message = 'Chưa đăng nhập được. Vui lòng kiểm tra mạng và thử lại.';
    }
    notify();
    return null;
  }
}

export async function saveProgressToCloud() {
  if (!auth?.currentUser) {
    const user = await signInWithGoogle(false);
    if (!user) return false;
  }
  return await writeProgressNow();
}

export async function signOutGoogle() {
  clearTimeout(syncTimer);
  syncTimer = null;
  unsubDoc?.();
  unsubDoc = null;
  hasCloudDoc = false;
  if (!auth) return;
  try {
    await signOut(auth);
  } finally {
    state.user = null;
    state.status = 'idle';
    state.message = 'Đã đăng xuất. Tiến độ hiện tại vẫn còn trên thiết bị này.';
    state.lastSyncedAt = '';
    state.showOpenInBrowser = false;
    notify();
  }
}

export async function initCloudSync(appHooks) {
  hooks = appHooks;
  if (initialized) {
    notify();
    return;
  }
  initialized = true;
  state.standaloneUrl = getStandaloneUrl();
  state.showOpenInBrowser = window.self !== window.top;

  try {
    const res = await fetch('./firebase-applet-config.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('Không đọc được cấu hình đồng bộ.');
    const firebaseConfig = await res.json();
    if (!firebaseConfig?.apiKey || !firebaseConfig?.projectId) {
      throw new Error('Thiếu cấu hình kết nối.');
    }

    app = initializeApp(firebaseConfig);
    db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
    auth = getAuth(app);
    state.ready = true;

    onAuthStateChanged(auth, (user) => {
      unsubDoc?.();
      unsubDoc = null;
      hasCloudDoc = false;
      if (!user) {
        state.user = null;
        if (state.status !== 'error') {
          state.status = 'idle';
        }
        state.lastSyncedAt = '';
        notify();
        return;
      }
      state.user = {
        uid: user.uid,
        displayName: user.displayName || '',
        email: user.email || '',
        photoURL: user.photoURL || ''
      };
      notify();
      attachUserSync(user).catch(() => {});
    });

    window.addEventListener('online', () => {
      if (auth?.currentUser) {
        scheduleSync(false);
      }
    });
  } catch (err) {
    state.ready = false;
    state.status = 'offline';
    state.message = 'Đang chạy ở chế độ cục bộ trên thiết bị.';
    console.warn('Cloud sync initialization skipped:', err);
    notify();
  }
}

window.IPACloud = {
  init: initCloudSync,
  signIn: signInWithGoogle,
  signOut: signOutGoogle,
  syncNow: saveProgressToCloud,
  scheduleSync
};

if (window.__ipaCloudHooks) {
  initCloudSync(window.__ipaCloudHooks);
}
