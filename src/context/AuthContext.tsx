import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const PENDING_KEY = 'quikstudy-email-confirm'

type AuthState = {
  isLoggedIn: boolean
  userId: string
  name: string
  email: string
  createdAt: string
  provider: string
  avatarUrl: string
}

export type PendingConfirmation = {
  name: string
  email: string
}

type AuthResult = { ok: true } | { ok: false; error: string }

type SignupResult =
  | { ok: true; needsConfirmation: boolean }
  | { ok: false; error: string }

type AuthContextValue = AuthState & {
  isLoading: boolean
  pendingConfirmation: PendingConfirmation | null
  loginWithPassword: (email: string, password: string) => Promise<AuthResult>
  loginWithGoogle: (redirectPath?: string) => Promise<AuthResult>
  logout: () => Promise<void>
  startEmailConfirmation: (
    name: string,
    email: string,
    password: string,
  ) => Promise<SignupResult>
  resendConfirmationCode: () => Promise<AuthResult>
}

const AuthContext = createContext<AuthContextValue | null>(null)

function normalizeEmail(email: string) {
  return email.trim().toLowerCase()
}

function displayNameFromUser(user: User | null | undefined) {
  const meta = user?.user_metadata
  const fromMeta =
    (typeof meta?.name === 'string' && meta.name.trim()) ||
    (typeof meta?.full_name === 'string' && meta.full_name.trim())
  if (fromMeta) return fromMeta

  const local = user?.email?.split('@')[0]?.trim()
  if (local) return local.charAt(0).toUpperCase() + local.slice(1)
  return 'Learner'
}

function providerFromUser(user: User) {
  const fromApp =
    typeof user.app_metadata?.provider === 'string'
      ? user.app_metadata.provider
      : ''
  if (fromApp) return fromApp

  const identity = user.identities?.[0]
  return typeof identity?.provider === 'string' ? identity.provider : 'email'
}

function avatarFromUser(user: User) {
  const meta = user.user_metadata
  const url =
    (typeof meta?.avatar_url === 'string' && meta.avatar_url) ||
    (typeof meta?.picture === 'string' && meta.picture) ||
    ''
  return url
}

function authFromSession(session: Session | null): AuthState {
  if (!session?.user) {
    return {
      isLoggedIn: false,
      userId: '',
      name: '',
      email: '',
      createdAt: '',
      provider: '',
      avatarUrl: '',
    }
  }

  return {
    isLoggedIn: true,
    userId: session.user.id,
    name: displayNameFromUser(session.user),
    email: session.user.email ?? '',
    createdAt: session.user.created_at ?? '',
    provider: providerFromUser(session.user),
    avatarUrl: avatarFromUser(session.user),
  }
}

function readPending(): PendingConfirmation | null {
  try {
    const raw = sessionStorage.getItem(PENDING_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    const name = (parsed as { name?: unknown }).name
    const email = (parsed as { email?: unknown }).email
    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      !name.trim() ||
      !email.trim()
    ) {
      return null
    }
    return { name: name.trim(), email: normalizeEmail(email) }
  } catch {
    return null
  }
}

function writePending(pending: PendingConfirmation | null) {
  if (!pending) {
    sessionStorage.removeItem(PENDING_KEY)
    return
  }
  sessionStorage.setItem(PENDING_KEY, JSON.stringify(pending))
}

function friendlyAuthError(message: string) {
  const lower = message.toLowerCase()
  if (lower.includes('invalid login credentials')) {
    return 'Email or password is incorrect.'
  }
  if (lower.includes('email not confirmed')) {
    return 'Confirm your email before logging in.'
  }
  if (lower.includes('user already registered')) {
    return 'An account with this email already exists. Log in instead.'
  }
  if (lower.includes('token') || lower.includes('otp') || lower.includes('expired')) {
    return 'That code is invalid or expired. Try again or resend a new code.'
  }
  if (lower.includes('rate limit') || lower.includes('security purposes')) {
    return 'Too many attempts. Wait a moment and try again.'
  }
  if (lower.includes('provider is not enabled') || lower.includes('unsupported provider')) {
    return 'Google sign-in is not enabled yet. Turn on the Google provider in Supabase Auth.'
  }
  return message || 'Something went wrong. Try again.'
}

function missingConfigResult(): AuthResult {
  return {
    ok: false,
    error:
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.',
  }
}

function missingConfigSignupResult(): SignupResult {
  return {
    ok: false,
    error:
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.',
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<AuthState>({
    isLoggedIn: false,
    userId: '',
    name: '',
    email: '',
    createdAt: '',
    provider: '',
    avatarUrl: '',
  })
  const [isLoading, setIsLoading] = useState(true)
  const [pendingConfirmation, setPendingConfirmation] = useState(readPending)

  useEffect(() => {
    let mounted = true

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!mounted) return
      const next = authFromSession(session)
      setAuth(next)
      if (next.isLoggedIn) {
        writePending(null)
        setPendingConfirmation(null)
      }
      setIsLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const next = authFromSession(session)
      setAuth(next)
      if (next.isLoggedIn) {
        writePending(null)
        setPendingConfirmation(null)
      }
      setIsLoading(false)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  const loginWithPassword = useCallback(
    async (email: string, password: string): Promise<AuthResult> => {
      if (!isSupabaseConfigured()) return missingConfigResult()

      const { data, error } = await supabase.auth.signInWithPassword({
        email: normalizeEmail(email),
        password,
      })

      if (error) {
        return { ok: false, error: friendlyAuthError(error.message) }
      }

      setAuth(authFromSession(data.session))
      writePending(null)
      setPendingConfirmation(null)
      return { ok: true }
    },
    [],
  )

  const loginWithGoogle = useCallback(
    async (redirectPath = '/explore'): Promise<AuthResult> => {
      if (!isSupabaseConfigured()) return missingConfigResult()

      const path = redirectPath.startsWith('/') ? redirectPath : '/explore'
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}${path}`,
        },
      })

      if (error) {
        return { ok: false, error: friendlyAuthError(error.message) }
      }

      return { ok: true }
    },
    [],
  )

  const logout = useCallback(async () => {
    await supabase.auth.signOut()
    writePending(null)
    setPendingConfirmation(null)
    setAuth({
      isLoggedIn: false,
      userId: '',
      name: '',
      email: '',
      createdAt: '',
      provider: '',
      avatarUrl: '',
    })
  }, [])

  const startEmailConfirmation = useCallback(
    async (
      name: string,
      email: string,
      password: string,
    ): Promise<SignupResult> => {
      if (!isSupabaseConfigured()) return missingConfigSignupResult()

      const normalized = normalizeEmail(email)
      const trimmedName = name.trim() || 'Learner'

      const { data, error } = await supabase.auth.signUp({
        email: normalized,
        password,
        options: {
          data: { name: trimmedName },
          emailRedirectTo: `${window.location.origin}/explore`,
        },
      })

      if (error) {
        return { ok: false, error: friendlyAuthError(error.message) }
      }

      // Email confirmations disabled in the project: user is signed in already.
      if (data.session) {
        setAuth(authFromSession(data.session))
        writePending(null)
        setPendingConfirmation(null)
        return { ok: true, needsConfirmation: false }
      }

      // Supabase may return a user with empty identities when the email is taken.
      if (data.user && data.user.identities && data.user.identities.length === 0) {
        return {
          ok: false,
          error: 'An account with this email already exists. Log in instead.',
        }
      }

      const pending = { name: trimmedName, email: normalized }
      writePending(pending)
      setPendingConfirmation(pending)
      return { ok: true, needsConfirmation: true }
    },
    [],
  )

  const resendConfirmationCode = useCallback(async (): Promise<AuthResult> => {
    if (!isSupabaseConfigured()) return missingConfigResult()

    const pending = pendingConfirmation ?? readPending()
    if (!pending) {
      return { ok: false, error: 'No confirmation in progress. Sign up again.' }
    }

    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: pending.email,
      options: {
        emailRedirectTo: `${window.location.origin}/explore`,
      },
    })

    if (error) {
      return { ok: false, error: friendlyAuthError(error.message) }
    }

    return { ok: true }
  }, [pendingConfirmation])

  const value = useMemo(
    () => ({
      isLoggedIn: auth.isLoggedIn,
      userId: auth.userId,
      name: auth.name,
      email: auth.email,
      createdAt: auth.createdAt,
      provider: auth.provider,
      avatarUrl: auth.avatarUrl,
      isLoading,
      pendingConfirmation,
      loginWithPassword,
      loginWithGoogle,
      logout,
      startEmailConfirmation,
      resendConfirmationCode,
    }),
    [
      auth,
      isLoading,
      pendingConfirmation,
      loginWithPassword,
      loginWithGoogle,
      logout,
      startEmailConfirmation,
      resendConfirmationCode,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
