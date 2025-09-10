import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  User, 
  Phone, 
  Shield, 
  CheckCircle, 
  ArrowLeft,
  Smartphone,
  Fingerprint,
  Scan,
  Clock,
  AlertTriangle
} from 'lucide-react';

interface RegistrationStep {
  id: number;
  title: string;
  subtitle: string;
}

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { addNotification } = useNotification();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otpCountdown, setOtpCountdown] = useState(0);
  const [biometricSupported, setBiometricSupported] = useState(false);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  
  // Form data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    otp: '',
    password: '',
    confirmPassword: ''
  });
  
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const steps: RegistrationStep[] = [
    { id: 1, title: 'Personal Info', subtitle: 'Tell us about yourself' },
    { id: 2, title: 'Phone Verification', subtitle: 'Verify your phone number' },
    { id: 3, title: 'Security Setup', subtitle: 'Create your password' },
    { id: 4, title: 'Biometric Setup', subtitle: 'Optional security enhancement' }
  ];

  // Check biometric support on component mount
  useEffect(() => {
    checkBiometricSupport();
  }, []);

  // OTP countdown timer
  useEffect(() => {
    if (otpCountdown > 0) {
      const timer = setTimeout(() => setOtpCountdown(otpCountdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [otpCountdown]);

  const checkBiometricSupport = async () => {
    try {
      // Check if WebAuthn is supported
      if (window.PublicKeyCredential) {
        const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
        setBiometricSupported(available);
      }
    } catch (error) {
      console.log('Biometric check failed:', error);
      setBiometricSupported(false);
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: {[key: string]: string} = {};

    switch (step) {
      case 1:
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        else if (!/^\+?[\d\s\-\(\)]{10,}$/.test(formData.phone)) newErrors.phone = 'Phone number is invalid';
        break;
      
      case 2:
        if (!otpVerified && !formData.otp.trim()) newErrors.otp = 'OTP is required';
        else if (!otpVerified && formData.otp.length !== 6) newErrors.otp = 'OTP must be 6 digits';
        break;
      
      case 3:
        if (!formData.password) newErrors.password = 'Password is required';
        else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
        if (!formData.confirmPassword) newErrors.confirmPassword = 'Please confirm your password';
        else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const sendOTP = async () => {
    if (!formData.phone.trim()) {
      setErrors({ phone: 'Phone number is required' });
      return;
    }

    setLoading(true);
    try {
      // Simulate OTP sending
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setOtpSent(true);
      setOtpCountdown(60);
      addNotification({
        type: 'success',
        message: `OTP sent to ${formData.phone}`
      });
    } catch (error) {
      addNotification({
        type: 'error',
        message: 'Failed to send OTP. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async () => {
    if (!formData.otp || formData.otp.length !== 6) {
      setErrors({ otp: 'Please enter a valid 6-digit OTP' });
      return;
    }

    setLoading(true);
    try {
      // Simulate OTP verification
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo, accept any 6-digit code
      setOtpVerified(true);
      addNotification({
        type: 'success',
        message: 'Phone number verified successfully!'
      });
      
      // Auto-advance to next step
      setTimeout(() => setCurrentStep(3), 1000);
    } catch (error) {
      setErrors({ otp: 'Invalid OTP. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const setupBiometric = async () => {
    if (!biometricSupported) return;

    setLoading(true);
    try {
      // Simulate biometric setup
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setBiometricEnabled(true);
      addNotification({
        type: 'success',
        message: 'Biometric authentication enabled!'
      });
    } catch (error) {
      addNotification({
        type: 'error',
        message: 'Biometric setup failed. You can enable it later in settings.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleNext = async () => {
    if (!validateStep(currentStep)) return;

    if (currentStep === 2 && !otpVerified) {
      await verifyOTP();
      return;
    }

    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      await handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) return;

    setLoading(true);
    try {
      await register(formData.name, formData.email, formData.password);
      
      addNotification({
        type: 'success',
        message: 'Account created successfully! Welcome to FundCircle!'
      });
    } catch (error: any) {
      addNotification({
        type: 'error',
        message: error.message || 'Registration failed. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 bg-slate-800/50 border rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all ${
                    errors.name ? 'border-red-500' : 'border-slate-600'
                  }`}
                  placeholder="Enter your full name"
                />
              </div>
              {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 bg-slate-800/50 border rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all ${
                    errors.email ? 'border-red-500' : 'border-slate-600'
                  }`}
                  placeholder="Enter your email"
                />
              </div>
              {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
            </div>

            {/* Phone Field */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-2">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Phone className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 bg-slate-800/50 border rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all ${
                    errors.phone ? 'border-red-500' : 'border-slate-600'
                  }`}
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              {errors.phone && <p className="mt-1 text-sm text-red-400">{errors.phone}</p>}
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            {/* Phone Display */}
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-8 w-8 text-white" />
              </div>
              <p className="text-slate-300">
                We've sent a verification code to
              </p>
              <p className="text-white font-semibold">{formData.phone}</p>
            </div>

            {!otpSent ? (
              <div className="text-center">
                <button
                  onClick={sendOTP}
                  disabled={loading}
                  className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-xl shadow-lg hover:shadow-cyan-500/50 transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Sending OTP...
                    </div>
                  ) : (
                    'Send Verification Code'
                  )}
                </button>
              </div>
            ) : (
              <>
                {/* OTP Input */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Verification Code
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={formData.otp}
                    onChange={(e) => handleInputChange('otp', e.target.value.replace(/\D/g, ''))}
                    className={`w-full px-4 py-3 bg-slate-800/50 border rounded-xl text-white text-center text-2xl font-mono tracking-widest placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all ${
                      errors.otp ? 'border-red-500' : 'border-slate-600'
                    }`}
                    placeholder="000000"
                  />
                  {errors.otp && <p className="mt-1 text-sm text-red-400">{errors.otp}</p>}
                </div>

                {/* Resend OTP */}
                <div className="text-center">
                  {otpCountdown > 0 ? (
                    <p className="text-slate-400 flex items-center justify-center">
                      <Clock className="h-4 w-4 mr-2" />
                      Resend code in {otpCountdown}s
                    </p>
                  ) : (
                    <button
                      onClick={sendOTP}
                      className="text-cyan-400 hover:text-cyan-300 font-medium"
                    >
                      Resend verification code
                    </button>
                  )}
                </div>

                {/* Verify Button */}
                {!otpVerified && (
                  <button
                    onClick={verifyOTP}
                    disabled={loading || formData.otp.length !== 6}
                    className="w-full px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:shadow-emerald-500/50 transition-all disabled:opacity-50"
                  >
                    {loading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Verifying...
                      </div>
                    ) : (
                      'Verify Code'
                    )}
                  </button>
                )}

                {/* Success State */}
                {otpVerified && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-center p-6 bg-emerald-500/20 border border-emerald-500/30 rounded-xl"
                  >
                    <CheckCircle className="h-12 w-12 text-emerald-400 mx-auto mb-2" />
                    <p className="text-emerald-300 font-semibold">Phone Verified!</p>
                  </motion.div>
                )}
              </>
            )}
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className={`w-full pl-10 pr-12 py-3 bg-slate-800/50 border rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all ${
                    errors.password ? 'border-red-500' : 'border-slate-600'
                  }`}
                  placeholder="Create a strong password"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-slate-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-slate-400" />
                  )}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-sm text-red-400">{errors.password}</p>}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-300 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  className={`w-full pl-10 pr-12 py-3 bg-slate-800/50 border rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all ${
                    errors.confirmPassword ? 'border-red-500' : 'border-slate-600'
                  }`}
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-5 w-5 text-slate-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-slate-400" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && <p className="mt-1 text-sm text-red-400">{errors.confirmPassword}</p>}
            </div>

            {/* Password Strength Indicator */}
            <div className="space-y-2">
              <p className="text-sm text-slate-400">Password strength:</p>
              <div className="flex space-x-1">
                {[1, 2, 3, 4].map((level) => {
                  const strength = formData.password.length >= 6 ? 2 : formData.password.length >= 3 ? 1 : 0;
                  return (
                    <div
                      key={level}
                      className={`h-2 flex-1 rounded-full transition-all ${
                        level <= strength
                          ? strength >= 3 ? 'bg-emerald-500' : strength >= 2 ? 'bg-yellow-500' : 'bg-red-500'
                          : 'bg-slate-700'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6 text-center"
          >
            {/* Biometric Icon */}
            <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
              {biometricSupported ? (
                <Fingerprint className="h-12 w-12 text-white" />
              ) : (
                <Scan className="h-12 w-12 text-white" />
              )}
            </div>

            {biometricSupported ? (
              <>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">Enable Biometric Login</h3>
                  <p className="text-slate-300">
                    Use your fingerprint or Face ID for quick and secure access to your account.
                  </p>
                </div>

                {!biometricEnabled ? (
                  <div className="space-y-4">
                    <button
                      onClick={setupBiometric}
                      disabled={loading}
                      className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50"
                    >
                      {loading ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Setting up...
                        </div>
                      ) : (
                        'Enable Biometric Login'
                      )}
                    </button>
                    
                    <button
                      onClick={() => handleSubmit()}
                      className="w-full px-6 py-3 text-slate-300 hover:text-white font-medium transition-colors"
                    >
                      Skip for now
                    </button>
                  </div>
                ) : (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="p-6 bg-emerald-500/20 border border-emerald-500/30 rounded-xl"
                  >
                    <CheckCircle className="h-12 w-12 text-emerald-400 mx-auto mb-2" />
                    <p className="text-emerald-300 font-semibold">Biometric Login Enabled!</p>
                  </motion.div>
                )}
              </>
            ) : (
              <>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">Biometric Not Available</h3>
                  <p className="text-slate-300">
                    Your device doesn't support biometric authentication, but you can enable it later if available.
                  </p>
                </div>
                
                <div className="p-4 bg-yellow-500/20 border border-yellow-500/30 rounded-xl">
                  <AlertTriangle className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
                  <p className="text-yellow-300 text-sm">
                    You can enable biometric login later in your security settings.
                  </p>
                </div>
              </>
            )}
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6">
          <button
            onClick={currentStep === 1 ? () => navigate('/onboarding') : handleBack}
            className="flex items-center text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back
          </button>
          
          <div className="text-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-1">
              FundCircle
            </h1>
            <p className="text-xs text-slate-400">Building wealth together</p>
          </div>
          
          <div className="w-16" /> {/* Spacer */}
        </div>

        {/* Progress Bar */}
        <div className="px-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  currentStep > step.id ? 'bg-emerald-500 text-white' :
                  currentStep === step.id ? 'bg-cyan-500 text-white' :
                  'bg-slate-700 text-slate-400'
                }`}>
                  {currentStep > step.id ? <CheckCircle className="h-4 w-4" /> : step.id}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-1 mx-2 rounded-full transition-all ${
                    currentStep > step.id ? 'bg-emerald-500' : 'bg-slate-700'
                  }`} />
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <h2 className="text-xl font-bold text-white">{steps[currentStep - 1].title}</h2>
            <p className="text-slate-400">{steps[currentStep - 1].subtitle}</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 px-6 pb-8">
          <div className="max-w-md mx-auto">
            <div className="bg-slate-800/30 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/50">
              <AnimatePresence mode="wait">
                {renderStep()}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="p-6">
          <div className="max-w-md mx-auto">
            {currentStep < 4 && (currentStep !== 2 || otpVerified) && (
              <button
                onClick={handleNext}
                disabled={loading}
                className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-xl shadow-lg hover:shadow-cyan-500/50 transition-all disabled:opacity-50"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    {currentStep === 4 ? 'Creating Account...' : 'Processing...'}
                  </div>
                ) : (
                  currentStep === 3 ? 'Create Account' : 'Continue'
                )}
              </button>
            )}

            {/* Login Link */}
            <div className="text-center mt-6">
              <p className="text-slate-400">
                Already have an account?{' '}
                <Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-medium">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}