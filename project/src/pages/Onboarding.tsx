import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Shield, 
  TrendingUp, 
  ChevronRight, 
  ChevronLeft,
  Star,
  Lock,
  DollarSign,
  Target,
  Award,
  CheckCircle,
  Sparkles
} from 'lucide-react';

interface OnboardingScreen {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  visual: React.ReactNode;
  gradient: string;
  iconColor: string;
}

export default function Onboarding() {
  const navigate = useNavigate();
  const [currentScreen, setCurrentScreen] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const screens: OnboardingScreen[] = [
    {
      id: 1,
      title: "Build Wealth Together",
      subtitle: "Join the Circle",
      description: "Building wealth together. Connect with trusted members in funding circles. Pool resources, share goals, and achieve financial success as a community.",
      gradient: "from-cyan-500 via-blue-500 to-purple-600",
      iconColor: "text-cyan-400",
      visual: (
        <div className="relative w-80 h-80 mx-auto">
          {/* Central Circle */}
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center shadow-2xl"
            animate={{ 
              scale: [1, 1.1, 1],
              boxShadow: [
                '0 0 30px rgba(34, 211, 238, 0.4)',
                '0 0 50px rgba(34, 211, 238, 0.8)',
                '0 0 30px rgba(34, 211, 238, 0.4)'
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <DollarSign className="h-10 w-10 text-white" />
          </motion.div>

          {/* Orbiting People Icons */}
          {[0, 1, 2, 3, 4, 5].map((index) => {
            const angle = (index * 60) * (Math.PI / 180);
            const radius = 120;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            return (
              <motion.div
                key={index}
                className="absolute w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center shadow-xl"
                style={{
                  left: `calc(50% + ${x}px - 32px)`,
                  top: `calc(50% + ${y}px - 32px)`,
                }}
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity, delay: index * 0.3 }
                }}
              >
                <Users className="h-8 w-8 text-white" />
              </motion.div>
            );
          })}

          {/* Connecting Lines */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 320 320">
            {[0, 1, 2, 3, 4, 5].map((index) => {
              const angle = (index * 60) * (Math.PI / 180);
              const radius = 120;
              const x1 = 160 + Math.cos(angle) * 40;
              const y1 = 160 + Math.sin(angle) * 40;
              const x2 = 160 + Math.cos(angle) * radius;
              const y2 = 160 + Math.sin(angle) * radius;
              
              return (
                <motion.line
                  key={index}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="url(#gradient1)"
                  strokeWidth="2"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.6 }}
                  transition={{ duration: 2, delay: index * 0.2 }}
                />
              );
            })}
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      )
    },
    {
      id: 2,
      title: "Safe & Secure",
      subtitle: "Bank-Level Security",
      description: "Your funds are protected with enterprise-grade security, KYC verification, and smart escrow systems. Trust and transparency at every step.",
      gradient: "from-emerald-500 via-teal-500 to-cyan-600",
      iconColor: "text-emerald-400",
      visual: (
        <div className="relative w-80 h-80 mx-auto flex items-center justify-center">
          {/* Main Shield */}
          <motion.div
            className="relative z-10"
            animate={{ 
              scale: [1, 1.05, 1],
              rotateY: [0, 5, 0, -5, 0]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="w-32 h-40 bg-gradient-to-b from-emerald-400 to-teal-600 rounded-t-full rounded-b-lg flex items-center justify-center shadow-2xl relative overflow-hidden">
              {/* Shield Pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
              <Shield className="h-16 w-16 text-white z-10" />
              
              {/* Checkmark */}
              <motion.div
                className="absolute bottom-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, type: "spring" }}
              >
                <CheckCircle className="h-5 w-5 text-emerald-600" />
              </motion.div>
            </div>
          </motion.div>

          {/* Floating Security Icons */}
          {[
            { icon: Lock, position: { top: '10%', left: '20%' }, delay: 0.5 },
            { icon: Award, position: { top: '20%', right: '15%' }, delay: 1 },
            { icon: Star, position: { bottom: '25%', left: '15%' }, delay: 1.5 },
            { icon: CheckCircle, position: { bottom: '15%', right: '20%' }, delay: 2 }
          ].map((item, index) => (
            <motion.div
              key={index}
              className="absolute w-12 h-12 bg-gradient-to-r from-teal-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg"
              style={item.position}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: [0, 1.2, 1], 
                opacity: 1,
                y: [0, -10, 0]
              }}
              transition={{ 
                delay: item.delay,
                duration: 0.6,
                y: { duration: 2, repeat: Infinity, delay: item.delay }
              }}
            >
              <item.icon className="h-6 w-6 text-white" />
            </motion.div>
          ))}

          {/* Security Rings */}
          {[1, 2, 3].map((ring) => (
            <motion.div
              key={ring}
              className="absolute border-2 border-emerald-400/30 rounded-full"
              style={{
                width: `${ring * 80 + 160}px`,
                height: `${ring * 80 + 160}px`,
              }}
              animate={{ rotate: ring % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 20 + ring * 5, repeat: Infinity, ease: "linear" }}
            />
          ))}
        </div>
      )
    },
    {
      id: 3,
      title: "Your Money, Your Circle",
      subtitle: "Smart Dashboard",
      description: "Track contributions, monitor payouts, and manage your financial circles with our intuitive dashboard. Complete transparency and control.",
      gradient: "from-purple-500 via-pink-500 to-rose-600",
      iconColor: "text-purple-400",
      visual: (
        <div className="relative w-80 h-80 mx-auto">
          {/* Dashboard Preview */}
          <motion.div
            className="relative w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-700"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Header */}
            <div className="p-4 border-b border-slate-700 bg-gradient-to-r from-purple-600/20 to-pink-600/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full" />
                  <span className="text-white font-bold text-sm">FundCircle</span>
                </div>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-red-400 rounded-full" />
                  <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                  <div className="w-2 h-2 bg-green-400 rounded-full" />
                </div>
              </div>
            </div>

            {/* Balance Circle */}
            <div className="flex items-center justify-center py-6">
              <div className="relative">
                <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#374151"
                    strokeWidth="8"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="url(#dashboardGradient)"
                    strokeWidth="8"
                    strokeDasharray="251"
                    initial={{ strokeDashoffset: 251 }}
                    animate={{ strokeDashoffset: 50 }}
                    transition={{ duration: 2, delay: 0.5 }}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold text-xs">$5.4K</span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="px-4 space-y-2">
              {[
                { label: 'Active Campaigns', value: '2', color: 'bg-cyan-500' },
                { label: 'Total Contributed', value: '$15K', color: 'bg-emerald-500' },
                { label: 'Next Payout', value: 'Feb 15', color: 'bg-purple-500' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-between p-2 bg-slate-700/50 rounded-lg"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1 + index * 0.2 }}
                >
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 ${stat.color} rounded-full`} />
                    <span className="text-slate-300 text-xs">{stat.label}</span>
                  </div>
                  <span className="text-white font-semibold text-xs">{stat.value}</span>
                </motion.div>
              ))}
            </div>

            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <defs>
                <linearGradient id="dashboardGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Floating Elements */}
          {[
            { icon: TrendingUp, position: { top: '10%', right: '-10%' } },
            { icon: Target, position: { bottom: '20%', left: '-10%' } },
            { icon: Sparkles, position: { top: '60%', right: '-15%' } }
          ].map((item, index) => (
            <motion.div
              key={index}
              className="absolute w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg"
              style={item.position}
              animate={{ 
                y: [0, -15, 0],
                rotate: [0, 180, 360]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                delay: index * 0.5
              }}
            >
              <item.icon className="h-5 w-5 text-white" />
            </motion.div>
          ))}
        </div>
      )
    },
    {
      id: 4,
      title: "Ready to Start?",
      subtitle: "Join FundCircle Today",
      description: "Create your account in minutes and start building wealth with trusted community members. Your financial future begins now.",
      gradient: "from-indigo-500 via-purple-500 to-pink-600",
      iconColor: "text-indigo-400",
      visual: (
        <div className="relative w-80 h-80 mx-auto flex items-center justify-center">
          {/* Success Animation */}
          <motion.div
            className="relative"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
          >
            <div className="w-40 h-40 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-2xl relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              />
              <CheckCircle className="h-20 w-20 text-white z-10" />
            </div>
          </motion.div>

          {/* Celebration Particles */}
          {Array.from({ length: 12 }).map((_, index) => {
            const angle = (index * 30) * (Math.PI / 180);
            const radius = 100;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            return (
              <motion.div
                key={index}
                className="absolute w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                }}
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  y: [0, -30, -60]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.1,
                  repeatDelay: 1
                }}
              />
            );
          })}

          {/* Pulsing Rings */}
          {[1, 2, 3].map((ring) => (
            <motion.div
              key={ring}
              className="absolute border-2 border-indigo-400/20 rounded-full"
              style={{
                width: `${ring * 60 + 160}px`,
                height: `${ring * 60 + 160}px`,
              }}
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                delay: ring * 0.3
              }}
            />
          ))}
        </div>
      )
    }
  ];

  const nextScreen = () => {
    if (currentScreen < screens.length - 1) {
      setCurrentScreen(currentScreen + 1);
    }
  };

  const prevScreen = () => {
    if (currentScreen > 0) {
      setCurrentScreen(currentScreen - 1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && currentScreen < screens.length - 1) {
      nextScreen();
    }
    if (isRightSwipe && currentScreen > 0) {
      prevScreen();
    }
  };

  const handleGetStarted = () => {
    navigate('/register');
  };

  const currentScreenData = screens[currentScreen];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div 
        className="relative z-10 h-screen flex flex-col"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Skip Button */}
        <div className="absolute top-6 right-6 z-20">
          <button
            onClick={() => navigate('/register')}
            className="text-slate-400 hover:text-white transition-colors font-medium"
          >
            Skip
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="max-w-md w-full text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScreen}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, type: "spring" }}
                className="space-y-8"
              >
                {/* Visual */}
                <div className="mb-8">
                  {currentScreenData.visual}
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h2 className={`text-sm font-bold uppercase tracking-wider bg-gradient-to-r ${currentScreenData.gradient} bg-clip-text text-transparent mb-2`}>
                      {currentScreenData.subtitle}
                    </h2>
                    <h1 className="text-4xl font-black text-white mb-4">
                      {currentScreenData.title}
                    </h1>
                  </motion.div>
                  
                  <motion.p
                    className="text-slate-300 text-lg leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    {currentScreenData.description}
                  </motion.p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pb-8 px-6">
          {/* Progress Dots */}
          <div className="flex justify-center space-x-3 mb-8">
            {screens.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentScreen(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentScreen
                    ? `bg-gradient-to-r ${currentScreenData.gradient} shadow-lg`
                    : 'bg-slate-600 hover:bg-slate-500'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between max-w-md mx-auto">
            {/* Previous Button */}
            <button
              onClick={prevScreen}
              disabled={currentScreen === 0}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all ${
                currentScreen === 0
                  ? 'text-slate-600 cursor-not-allowed'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <ChevronLeft className="h-5 w-5" />
              <span>Back</span>
            </button>

            {/* Next/Get Started Button */}
            {currentScreen === screens.length - 1 ? (
              <motion.button
                onClick={handleGetStarted}
                className={`flex items-center space-x-2 px-8 py-3 bg-gradient-to-r ${currentScreenData.gradient} text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Get Started</span>
                <Sparkles className="h-5 w-5" />
              </motion.button>
            ) : (
              <button
                onClick={nextScreen}
                className={`flex items-center space-x-2 px-6 py-3 bg-gradient-to-r ${currentScreenData.gradient} text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all`}
              >
                <span>Next</span>
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}