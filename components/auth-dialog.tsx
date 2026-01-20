"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Info } from "lucide-react"

interface AuthDialogProps {
  children: React.ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
  initialView?: 'login' | 'signup'
}

export function AuthDialog({ children, open, onOpenChange, initialView = 'login' }: AuthDialogProps) {
  const [view, setView] = useState<'login' | 'signup' | 'forgot-password'>(initialView)
  const [loginMode, setLoginMode] = useState<'email' | 'phone'>('email')
  const [step, setStep] = useState<'credentials' | 'code'>('credentials')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('+221')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [tmpToken, setTmpToken] = useState('')
  
  // Signup fields
  const [signupData, setSignupData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: '+221',
    password: '',
    confirmPassword: ''
  })
  
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [success, setSuccess] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const { sendLoginCode, verifyLogin, signup } = useAuth()

  // Mettre à jour la vue quand initialView change (si le dialog est ouvert)
  useEffect(() => {
    if (open) {
      setView(initialView)
    }
  }, [initialView, open])

  // Fonction pour formater le numéro de téléphone avec des espaces
  const formatPhoneNumber = (value: string): string => {
    // S'assurer que ça commence par +221
    if (!value.startsWith('+221')) {
      return '+221'
    }
    
    // Extraire tous les chiffres après +221
    const afterPrefix = value.substring(4).replace(/\D/g, '')
    
    // Limiter à 9 chiffres
    const digits = afterPrefix.slice(0, 9)
    
    // Si aucun chiffre, retourner juste +221
    if (digits.length === 0) {
      return '+221'
    }
    
    // Formater : +221 XX XXX XX XX
    let formatted = '+221'
    if (digits.length > 0) {
      formatted += ' ' + digits.slice(0, 2)
    }
    if (digits.length > 2) {
      formatted += ' ' + digits.slice(2, 5)
    }
    if (digits.length > 5) {
      formatted += ' ' + digits.slice(5, 7)
    }
    if (digits.length > 7) {
      formatted += ' ' + digits.slice(7, 9)
    }
    
    return formatted
  }

  const handleSendCode = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    setFieldErrors({})

    // Validation côté client
    if (loginMode === 'email' && (!email || !password)) {
      setError("L'email et le mot de passe sont requis.")
      setIsLoading(false)
      return
    }

    try {
      // Nettoyer le numéro de téléphone avant l'envoi (retirer les espaces)
      const cleanPhone = phone.replace(/\s/g, '')
      const result = await sendLoginCode(
        loginMode === 'email' ? email : undefined,
        loginMode === 'phone' ? cleanPhone : undefined,
        loginMode === 'email' ? password : undefined
      )
      
      if (result.success && result.tmpToken) {
        setTmpToken(result.tmpToken)
        setStep('code')
      } else {
        setError(result.message || "Erreur lors de l'envoi du code")
      }
    } catch (err) {
      setError("Une erreur est survenue")
      console.error("Erreur envoi code:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyCode = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const result = await verifyLogin(code, tmpToken, loginMode)
      
      if (result.success) {
        // Fermer le dialogue et réinitialiser le formulaire
        if (onOpenChange) {
          onOpenChange(false)
        }
        resetForm()
      } else {
        setError(result.message || "Code invalide")
      }
    } catch (err) {
      setError("Une erreur est survenue")
      console.error("Erreur vérification code:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    setFieldErrors({})
    setSuccess('')

    // Validation côté client
    const clientErrors: Record<string, string[]> = {}
    
    if (signupData.password !== signupData.confirmPassword) {
      clientErrors.confirmPassword = ['Les mots de passe ne correspondent pas']
    }

    if (signupData.password.length < 6) {
      clientErrors.password = ['Le mot de passe doit contenir au moins 6 caractères']
    }

    // Valider le téléphone (doit contenir au moins 9 chiffres après +221)
    const phoneDigits = signupData.phone.replace(/\D/g, '').replace(/^221/, '')
    if (signupData.phone === '+221' || phoneDigits.length < 9) {
      clientErrors.phone = ['Le numéro de téléphone est requis et doit contenir 9 chiffres']
    }

    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors)
      setIsLoading(false)
      return
    }

    try {
      // Nettoyer le numéro de téléphone avant l'envoi (retirer les espaces)
      const cleanPhone = signupData.phone.replace(/\s/g, '')
      const result = await signup({
        firstname: signupData.firstname,
        lastname: signupData.lastname,
        email: signupData.email,
        phone: cleanPhone,
        password: signupData.password,
      })

      if (result.success) {
        setSuccess(result.message || 'Inscription réussie ! Vous pouvez maintenant vous connecter.')
        // Basculer vers la connexion après 2 secondes
        setTimeout(() => {
          setView('login')
          setEmail(signupData.email)
          setLoginMode('email')
          resetSignupForm()
          setSuccess('')
        }, 2000)
      } else {
        if (result.errors && typeof result.errors === 'object') {
          // Afficher les erreurs de validation par champ
          setFieldErrors(result.errors)
          setError(result.message || "Veuillez corriger les erreurs ci-dessous")
        } else {
          setError(result.message || "Échec de l'inscription")
        }
      }
    } catch (err) {
      setError("Une erreur est survenue")
      console.error("Erreur inscription:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const resetForm = () => {
    setStep('credentials')
    setEmail('')
    setPhone('+221')
    setPassword('')
    setCode('')
    setTmpToken('')
    setError('')
    setFieldErrors({})
    setSuccess('')
    setLoginMode('email')
  }

  const resetSignupForm = () => {
    setSignupData({
      firstname: '',
      lastname: '',
      email: '',
      phone: '+221',
      password: '',
      confirmPassword: ''
    })
    setError('')
    setFieldErrors({})
    setSuccess('')
  }

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      resetForm()
      resetSignupForm()
      setView(initialView)
    }
    if (onOpenChange) {
      onOpenChange(newOpen)
    }
  }

  const switchToSignup = () => {
    setView('signup')
    resetForm()
    setError('')
    setFieldErrors({})
    setSuccess('')
  }

  const switchToLogin = () => {
    setView('login')
    resetSignupForm()
    setError('')
    setFieldErrors({})
    setSuccess('')
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            {view === 'login' 
              ? (step === 'credentials' ? 'Connexion' : 'Code de vérification')
              : 'Créer un compte'
            }
          </DialogTitle>
          <DialogDescription>
            {view === 'login'
              ? (step === 'credentials' 
                  ? "Connectez-vous à votre compte"
                  : `Entrez le code reçu par ${loginMode === 'email' ? 'email' : 'SMS'}`)
              : "Créez votre compte pour accéder à toutes les fonctionnalités"
            }
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4">
          {view === 'login' && (
            <div className="space-y-4">
            {step === 'credentials' ? (
              <>
                <div className="flex gap-2 p-1 bg-gray-100 rounded-lg mb-4">
                  <Button
                    type="button"
                    variant={loginMode === 'email' ? 'default' : 'ghost'}
                    className="flex-1 h-10 rounded-md cursor-pointer"
                    onClick={() => setLoginMode('email')}
                  >
                    Email
                  </Button>
                  <Button
                    type="button"
                    variant={loginMode === 'phone' ? 'default' : 'ghost'}
                    className="flex-1 h-10 rounded-md cursor-pointer"
                    onClick={() => setLoginMode('phone')}
                  >
                    Téléphone
                  </Button>
                </div>

                <form onSubmit={handleSendCode} className="space-y-4">
                  {loginMode === 'email' ? (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="auth-email">Email</Label>
                        <Input
                          id="auth-email"
                          type="email"
                          placeholder="exemple@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="h-11 rounded-lg"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="auth-password">Mot de passe</Label>
                        <Input
                          id="auth-password"
                          type="password"
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="h-11 rounded-lg"
                          required
                          minLength={6}
                        />
                      </div>
                      <div>
                        <Button
                          type="button"
                          variant="link"
                          className="text-sm text-primary hover:underline cursor-pointer"
                          onClick={() => setView('forgot-password')}
                        >
                          Mot de passe oublié ?
                        </Button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="auth-phone">Numéro de téléphone</Label>
                        <Input
                          id="auth-phone"
                          type="tel"
                          placeholder="+221 XX XXX XX XX"
                          value={phone}
                          onChange={(e) => {
                            const formatted = formatPhoneNumber(e.target.value)
                            setPhone(formatted)
                          }}
                          onFocus={(e) => {
                            // Positionner le curseur à la fin si c'est juste +221
                            if (phone === '+221') {
                              setTimeout(() => e.target.setSelectionRange(5, 5), 0)
                            } else {
                              // Positionner le curseur à la fin
                              setTimeout(() => e.target.setSelectionRange(e.target.value.length, e.target.value.length), 0)
                            }
                          }}
                          className="h-11 rounded-lg"
                          required
                        />
                        <div className="flex items-start gap-2 text-xs text-muted-foreground bg-blue-50 p-2 rounded-lg">
                          <Info className="h-4 w-4 mt-0.5 text-blue-600 flex-shrink-0" />
                          <span>Connexion réservée aux comptes mobiles. Un code de vérification sera envoyé par SMS.</span>
                        </div>
                      </div>
                    </>
                  )}
                  
                  {error && (
                    <div className="text-sm text-red-500 bg-red-50 p-3 rounded-lg">
                      {error}
                    </div>
                  )}
                  {success && (
                    <div className="text-sm text-green-600 bg-green-50 p-3 rounded-lg">
                      {success}
                    </div>
                  )}
                  <Button
                    className="w-full h-11 rounded-lg font-bold shadow-lg shadow-primary/20 cursor-pointer"
                    type="submit"
                    disabled={isLoading || (loginMode === 'email' ? !email : phone === '+221' || phone.replace(/\s/g, '').length < 13)}
                  >
                    {isLoading ? "Envoi en cours..." : loginMode === 'email' ? "Envoyer le code" : "Envoyer le code SMS"}
                  </Button>
                </form>
              </>
        ) : (
          <form onSubmit={handleVerifyCode} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="auth-code" className="text-center block">Code de vérification</Label>
              <div className="flex justify-center">
                <InputOTP maxLength={6} value={code} onChange={setCode}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                Code envoyé par {loginMode === 'email' ? 'email' : 'SMS'}
              </p>
            </div>
            {error && (
              <div className="text-sm text-red-500 bg-red-50 p-3 rounded-lg">
                {error}
              </div>
            )}
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1 h-11 rounded-lg"
                onClick={() => {
                  setStep('credentials')
                  setCode('')
                  setError('')
                }}
                disabled={isLoading}
              >
                Retour
              </Button>
              <Button
                className="flex-1 h-11 rounded-lg font-bold shadow-lg shadow-primary/20"
                type="submit"
                disabled={isLoading || code.length !== 6}
              >
                {isLoading ? "Vérification..." : "Se connecter"}
              </Button>
            </div>
          </form>
              )}

              {step === 'credentials' && (
                <div className="text-center mt-4 pt-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    Vous n'avez pas de compte ?{' '}
                    <button
                      type="button"
                      onClick={switchToSignup}
                      className="text-primary font-semibold hover:underline cursor-pointer"
                    >
                      S'inscrire
                    </button>
                  </p>
                </div>
              )}
            </div>
          )}

          {view === 'signup' && (
            <div className="space-y-4">
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-firstname">Prénom</Label>
                  <Input
                    id="signup-firstname"
                    type="text"
                    placeholder="Mamadou"
                    value={signupData.firstname}
                    onChange={(e) => setSignupData({ ...signupData, firstname: e.target.value })}
                    className={`h-11 rounded-lg ${fieldErrors.firstname ? 'border-red-500' : ''}`}
                    required
                  />
                  {fieldErrors.firstname && (
                    <p className="text-xs text-red-500 mt-1">
                      {fieldErrors.firstname[0]}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-lastname">Nom</Label>
                  <Input
                    id="signup-lastname"
                    type="text"
                    placeholder="Diop"
                    value={signupData.lastname}
                    onChange={(e) => setSignupData({ ...signupData, lastname: e.target.value })}
                    className={`h-11 rounded-lg ${fieldErrors.lastname ? 'border-red-500' : ''}`}
                    required
                  />
                  {fieldErrors.lastname && (
                    <p className="text-xs text-red-500 mt-1">
                      {fieldErrors.lastname[0]}
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-email">Email</Label>
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="exemple@email.com"
                  value={signupData.email}
                  onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                  className={`h-11 rounded-lg ${fieldErrors.email ? 'border-red-500' : ''}`}
                  required
                />
                {fieldErrors.email && (
                  <p className="text-xs text-red-500 mt-1">
                    {fieldErrors.email[0]}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-phone">Téléphone *</Label>
                <Input
                  id="signup-phone"
                  type="tel"
                  placeholder="+221 XX XXX XX XX"
                  value={signupData.phone}
                  onChange={(e) => {
                    const formatted = formatPhoneNumber(e.target.value)
                    setSignupData({ ...signupData, phone: formatted })
                  }}
                  onFocus={(e) => {
                    // Positionner le curseur à la fin si c'est juste +221
                    if (signupData.phone === '+221') {
                      setTimeout(() => e.target.setSelectionRange(5, 5), 0)
                    } else {
                      // Positionner le curseur à la fin
                      setTimeout(() => e.target.setSelectionRange(e.target.value.length, e.target.value.length), 0)
                    }
                  }}
                  className={`h-11 rounded-lg ${fieldErrors.phone ? 'border-red-500' : ''}`}
                  required
                />
                {fieldErrors.phone && (
                  <p className="text-xs text-red-500 mt-1">
                    {fieldErrors.phone[0]}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-passwor">Mot de passe</Label>
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="••••••••"
                  value={signupData.password}
                  onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                  className={`h-11 rounded-lg ${fieldErrors.password ? 'border-red-500' : ''}`}
                  required
                  minLength={6}
                />
                {fieldErrors.password && (
                  <p className="text-xs text-red-500 mt-1">
                    {fieldErrors.password[0]}
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  Minimum 6 caractères
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-confirm-password">Confirmer le mot de passe</Label>
                <Input
                  id="signup-confirm-password"
                  type="password"
                  placeholder="••••••••"
                  value={signupData.confirmPassword}
                  onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                  className={`h-11 rounded-lg ${fieldErrors.confirmPassword ? 'border-red-500' : ''}`}
                  required
                />
                {fieldErrors.confirmPassword && (
                  <p className="text-xs text-red-500 mt-1">
                    {fieldErrors.confirmPassword[0]}
                  </p>
                )}
              </div>
              {error && (
                <div className="text-sm text-red-500 bg-red-50 p-3 rounded-lg">
                  {error}
                </div>
              )}
              {success && (
                <div className="text-sm text-green-600 bg-green-50 p-3 rounded-lg">
                  {success}
                </div>
              )}
              <Button
                className="w-full h-11 rounded-lg font-bold shadow-lg shadow-primary/20 cursor-pointer"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? "Inscription en cours..." : "S'inscrire"}
              </Button>

              <div className="text-center mt-4 pt-4 border-t">
                <p className="text-sm text-muted-foreground">
                  Vous avez déjà un compte ?{' '}
                  <button
                    type="button"
                    onClick={switchToLogin}
                    className="text-primary font-semibold hover:underline cursor-pointer"
                  >
                    Se connecter
                  </button>
                </p>
              </div>
            </form>
          </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

