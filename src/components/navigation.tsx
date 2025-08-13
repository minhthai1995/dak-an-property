'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Phone, Mail } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface NavigationProps {
  language: 'en' | 'vi'
  onLanguageChange: (lang: 'en' | 'vi') => void
}

export default function Navigation({ language, onLanguageChange }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      // Update active section based on scroll position
      const sections = ['hero', 'property-details', 'location', 'contact']
      const currentSection = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (currentSection) {
        setActiveSection(currentSection)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const translations = {
    en: {
      home: 'Home',
      property: 'Property Details',
      location: 'Location',
      contact: 'Contact',
      phone: '+84 789 223 153',
      email: 'thikhanhha.ngo@gmail.com'
    },
    vi: {
      home: 'Trang chủ',
      property: 'Chi tiết BĐS',
      location: 'Vị trí',
      contact: 'Liên hệ',
      phone: '+84 789 223 153',
      email: 'thikhanhha.ngo@gmail.com'
    }
  }

  const t = translations[language]

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  const navItems = [
    { id: 'hero', label: t.home },
    { id: 'property-details', label: t.property },
    { id: 'location', label: t.location },
    { id: 'contact', label: t.contact }
  ]

  return (
    <motion.nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-lg border-b border-gray-200/50 shadow-lg' 
          : 'bg-transparent border-b border-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo with animation */}
          <motion.div 
            className="flex-shrink-0"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.h1 
              className={`text-xl font-bold transition-colors duration-300 ${
                isScrolled ? 'text-blue-600' : 'text-white'
              }`}
              animate={isScrolled ? {} : {
                textShadow: [
                  '0 0 5px rgba(255,255,255,0.5)',
                  '0 0 10px rgba(255,255,255,0.8)',
                  '0 0 5px rgba(255,255,255,0.5)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Đak An Property
            </motion.h1>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-2 relative">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg ${
                    isScrolled 
                      ? activeSection === item.id 
                        ? 'text-white' 
                        : 'text-gray-700 hover:text-blue-600'
                      : activeSection === item.id
                        ? 'text-blue-200'
                        : 'text-white/80 hover:text-white'
                  }`}
                  whileHover={{ 
                    scale: 1.05,
                    y: -2
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {/* Active indicator with animation */}
                  {activeSection === item.id && (
                    <motion.div
                      className={`absolute inset-0 rounded-lg ${
                        isScrolled 
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600'
                          : 'bg-white/20 backdrop-blur-sm border border-white/30'
                      }`}
                      layoutId="activeSection"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  
                  {/* Hover effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg opacity-0"
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                  
                  <span className="relative z-10">{item.label}</span>
                  
                  {/* Underline animation */}
                  <motion.div
                    className={`absolute bottom-0 left-1/2 h-0.5 ${
                      isScrolled ? 'bg-blue-600' : 'bg-white'
                    }`}
                    initial={{ width: 0, x: '-50%' }}
                    whileHover={{ width: '80%' }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Contact Info & Language Toggle */}
          <div className="hidden lg:flex items-center space-x-6">
            <motion.div 
              className={`flex items-center space-x-2 text-sm transition-colors duration-300 ${
                isScrolled ? 'text-gray-600' : 'text-white/80'
              }`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                animate={{ rotate: [0, 15, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Phone className="w-4 h-4" />
              </motion.div>
              <span className="font-medium">{t.phone}</span>
            </motion.div>
            
            <motion.div 
              className="flex items-center space-x-2 relative"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {/* Language toggle background */}
              <motion.div
                className={`absolute inset-0 rounded-lg ${
                  isScrolled ? 'bg-gray-100' : 'bg-white/10 backdrop-blur-sm'
                } border ${
                  isScrolled ? 'border-gray-200' : 'border-white/30'
                }`}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              />
              
              <div className="relative flex rounded-lg overflow-hidden">
                <motion.button
                  onClick={() => onLanguageChange('en')}
                  className={`px-3 py-2 text-xs font-bold relative z-10 transition-colors duration-300 ${
                    language === 'en' 
                      ? 'text-white' 
                      : isScrolled 
                        ? 'text-gray-600 hover:text-blue-600' 
                        : 'text-white/60 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  EN
                </motion.button>
                <motion.button
                  onClick={() => onLanguageChange('vi')}
                  className={`px-3 py-2 text-xs font-bold relative z-10 transition-colors duration-300 ${
                    language === 'vi' 
                      ? 'text-white' 
                      : isScrolled 
                        ? 'text-gray-600 hover:text-blue-600' 
                        : 'text-white/60 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  VI
                </motion.button>
                
                {/* Active language indicator */}
                <motion.div
                  className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-blue-600 to-purple-600 rounded"
                  initial={{ x: language === 'en' ? 0 : '100%' }}
                  animate={{ x: language === 'en' ? 0 : '100%' }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              </div>
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors duration-300 ${
                isScrolled 
                  ? 'text-gray-700 hover:text-blue-600 hover:bg-gray-100' 
                  : 'text-white hover:text-blue-200 hover:bg-white/10'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -50 }}
            animate={{ 
              opacity: 1, 
              height: 'auto', 
              y: 0,
              transition: {
                duration: 0.5,
                ease: "easeOut",
                staggerChildren: 0.1
              }
            }}
            exit={{ 
              opacity: 0, 
              height: 0, 
              y: -50,
              transition: { duration: 0.3 }
            }}
            className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200/50 shadow-xl"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-all duration-300 ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                      : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ 
                    opacity: 1, 
                    x: 0,
                    transition: { delay: index * 0.1 }
                  }}
                  whileHover={{ 
                    x: 10,
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    className="flex items-center justify-between"
                    whileHover={{ x: 5 }}
                  >
                    <span>{item.label}</span>
                    <motion.div
                      animate={activeSection === item.id ? { 
                        rotate: [0, 360],
                        scale: [1, 1.2, 1]
                      } : {}}
                      transition={{ duration: 0.8 }}
                      className="w-2 h-2 bg-current rounded-full"
                    />
                  </motion.div>
                </motion.button>
              ))}
              
              {/* Mobile Language Toggle with animation */}
              <motion.div 
                className="flex items-center justify-center space-x-2 py-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="relative flex bg-gray-100 rounded-full p-1 overflow-hidden">
                  <motion.button
                    onClick={() => onLanguageChange('en')}
                    className={`px-4 py-2 text-sm font-bold relative z-10 transition-colors duration-300 ${
                      language === 'en' ? 'text-white' : 'text-gray-600'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    EN
                  </motion.button>
                  <motion.button
                    onClick={() => onLanguageChange('vi')}
                    className={`px-4 py-2 text-sm font-bold relative z-10 transition-colors duration-300 ${
                      language === 'vi' ? 'text-white' : 'text-gray-600'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    VI
                  </motion.button>
                  
                  {/* Animated background */}
                  <motion.div
                    className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
                    animate={{ 
                      x: language === 'en' ? 2 : 'calc(100% + 2px)'
                    }}
                    transition={{ 
                      type: "spring", 
                      bounce: 0.3, 
                      duration: 0.6 
                    }}
                  />
                </div>
              </motion.div>

              {/* Mobile Contact Info with stagger animation */}
              <motion.div 
                className="border-t border-gray-200 pt-4 space-y-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <motion.div 
                  className="flex items-center space-x-3 text-sm text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  whileHover={{ x: 5 }}
                >
                  <motion.div
                    animate={{ rotate: [0, 15, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Phone className="w-5 h-5 text-blue-600" />
                  </motion.div>
                  <span className="font-medium">{t.phone}</span>
                </motion.div>
                
                <motion.div 
                  className="flex items-center space-x-3 text-sm text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  whileHover={{ x: 5 }}
                >
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 10, 0]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Mail className="w-5 h-5 text-purple-600" />
                  </motion.div>
                  <span className="font-medium">{t.email}</span>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}