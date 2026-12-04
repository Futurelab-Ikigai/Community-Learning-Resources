// Local account storage for demo auth (no backend). Passwords are hashed
// before storage — suitable for prototyping, not production security.

const ACCOUNTS_KEY = 'vp-accounts-v1'
const SESSION_KEY = 'vp-session-v1'

export function hashPassword(password) {
  let hash = 5381
  for (let i = 0; i < password.length; i += 1) {
    hash = (hash * 33) ^ password.charCodeAt(i)
  }
  return `vp-${(hash >>> 0).toString(36)}`
}

function safeGet(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // ignore
  }
}

function safeRemove(key) {
  try {
    localStorage.removeItem(key)
  } catch {
    // ignore
  }
}

function readAccounts() {
  try {
    const raw = safeGet(ACCOUNTS_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

function writeAccounts(accounts) {
  safeSet(ACCOUNTS_KEY, JSON.stringify(accounts))
}

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase()
}

export function getSession() {
  try {
    const raw = safeGet(SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed?.email ? { email: normalizeEmail(parsed.email) } : null
  } catch {
    return null
  }
}

export function setSession(email) {
  safeSet(SESSION_KEY, JSON.stringify({ email: normalizeEmail(email) }))
}

export function clearSession() {
  safeRemove(SESSION_KEY)
}

export function findAccount(email) {
  const accounts = readAccounts()
  return accounts[normalizeEmail(email)] ?? null
}

export function createAccount({ email, password, learnerState, authMethod = 'password', allowLocalReset = false }) {
  const normalized = normalizeEmail(email)
  const accounts = readAccounts()
  if (accounts[normalized]) {
    const existing = accounts[normalized]
    if (allowLocalReset || (authMethod === 'password' && (existing.authMethod === 'google' || !existing.passwordHash))) {
      accounts[normalized] = {
        ...existing,
        passwordHash: authMethod === 'password' ? hashPassword(password) : null,
        authMethod,
        learnerState,
        updatedAt: new Date().toISOString(),
      }
      writeAccounts(accounts)
      return { ok: true, converted: true }
    }
    return { ok: false, error: 'email_taken' }
  }
  accounts[normalized] = {
    email: normalized,
    passwordHash: authMethod === 'password' ? hashPassword(password) : null,
    authMethod,
    learnerState,
    createdAt: new Date().toISOString(),
  }
  writeAccounts(accounts)
  return { ok: true }
}

export function updateAccountLearnerState(email, learnerState) {
  const normalized = normalizeEmail(email)
  const accounts = readAccounts()
  const account = accounts[normalized]
  if (!account) return
  accounts[normalized] = { ...account, learnerState, updatedAt: new Date().toISOString() }
  writeAccounts(accounts)
}

export function verifyLogin(email, password) {
  const account = findAccount(email)
  if (!account) {
    return { ok: false, error: 'account_not_found' }
  }
  if (account.authMethod === 'google' || !account.passwordHash) {
    return { ok: false, error: 'google_account' }
  }
  if (account.passwordHash !== hashPassword(password)) {
    return { ok: false, error: 'invalid_password' }
  }
  return { ok: true, account }
}

export function deleteAccount(email) {
  const normalized = normalizeEmail(email)
  const accounts = readAccounts()
  delete accounts[normalized]
  writeAccounts(accounts)
}
