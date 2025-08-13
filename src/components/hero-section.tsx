'use client'

import { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, EffectFade, Parallax } from 'swiper/modules'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Calendar, Home, ChevronDown, Sparkles, Star, Award } from 'lucide-react'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'
import 'swiper/css/parallax'

interface HeroSectionProps {
  language: 'en' | 'vi'
}

export default function HeroSection({ language }: HeroSectionProps) {
  const [mounted, setMounted] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [showFloatingElements, setShowFloatingElements] = useState(false)

  useEffect(() => {
    setMounted(true)
    const timer = setTimeout(() => {
      setShowFloatingElements(true)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const translations = {
    en: {
      title: 'Premium Coastal Property in Da Nang',
      subtitle: 'Exclusive Development Land with Resort-style Living',
      area: '7,990 m² Total Area',
      location: 'Vo Nguyen Giap Street, Dien Ban Dong Ward, Da Nang',
      legalStatus: 'Full Legal Documentation',
      viewDetails: 'View Property Details',
      coordinates: 'GPS Coordinates: 15°55\'32.5"N 108°19\'08.4"E'
    },
    vi: {
      title: 'Bất Động Sản Ven Biển Cao Cấp Đà Nẵng',
      subtitle: 'Đất Phát Triển Độc Quyền với Phong Cách Resort',
      area: 'Tổng diện tích 7,990 m²',
      location: 'Đường Võ Nguyên Giáp, Phường Điện Bàn Đông, TP Đà Nẵng',
      legalStatus: 'Giấy tờ pháp lý đầy đủ',
      viewDetails: 'Xem Chi Tiết BĐS',
      coordinates: 'Tọa độ GPS: 15°55\'32.5"N 108°19\'08.4"E'
    }
  }

  const t = translations[language]

  // Sample property images - replace with actual property photos
  const propertyImages = [
    'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=1200&h=800&fit=crop',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop'
  ]

  const scrollToNextSection = () => {
    const element = document.getElementById('property-details')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }


  if (!mounted) {
    return (
      <div className="h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 animate-pulse flex items-center justify-center">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-16 h-16 border-4 border-white border-t-transparent rounded-full"
        />
      </div>
    )
  }

  return (
    <section id="hero" className="relative h-screen overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            initial={{
              x: Math.random() * window?.innerWidth || 1200,
              y: Math.random() * window?.innerHeight || 800,
              scale: 0,
              opacity: 0
            }}
            animate={{
              y: [null, -100, -200],
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeOut"
            }}
          />
        ))}
      </div>

      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade, Parallax]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ 
          clickable: true,
          bulletClass: 'swiper-pagination-bullet !bg-white/70 !w-3 !h-3 !mx-2',
          bulletActiveClass: 'swiper-pagination-bullet-active !bg-white !scale-125'
        }}
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
        }}
        effect="fade"
        fadeEffect={{
          crossFade: true
        }}
        parallax={true}
        loop={true}
        onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex)}
        className="h-full w-full"
      >
        {propertyImages.map((image, index) => (
          <SwiperSlide key={index}>
            <div
              className="h-full w-full bg-cover bg-center bg-no-repeat relative"
              style={{ backgroundImage: `url(${image})` }}
              data-swiper-parallax="-300"
            >
              <motion.div 
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
              />
              {/* Animated overlay gradient */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-transparent to-purple-600/20"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Hero Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="text-center text-white px-4 max-w-5xl mx-auto relative">
          
          {/* Floating decorative elements */}
          <AnimatePresence>
            {showFloatingElements && (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 100, scale: 0 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                  }}
                  transition={{ 
                    duration: 1,
                    ease: "easeOut"
                  }}
                  className="absolute -top-10 -left-10 w-6 h-6 text-yellow-400"
                >
                  <motion.div
                    animate={{ 
                      y: [-10, 10, -10],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <Sparkles className="w-full h-full" />
                  </motion.div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 100, scale: 0 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                  }}
                  transition={{ 
                    delay: 0.5,
                    duration: 1,
                    ease: "easeOut"
                  }}
                  className="absolute -top-5 -right-5 w-5 h-5 text-yellow-300"
                >
                  <motion.div
                    animate={{ 
                      y: [-10, 10, -10],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <Star className="w-full h-full fill-current" />
                  </motion.div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 100, scale: 0 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                  }}
                  transition={{ 
                    delay: 1,
                    duration: 1,
                    ease: "easeOut"
                  }}
                  className="absolute top-20 -right-16 w-8 h-8 text-blue-300"
                >
                  <motion.div
                    animate={{ 
                      y: [-10, 10, -10],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <Award className="w-full h-full" />
                  </motion.div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Animated title with typewriter effect */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h1 
              className="text-4xl md:text-7xl font-bold mb-6 leading-tight bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent"
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{
                backgroundSize: '200% 200%'
              }}
            >
              {t.title}
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl mb-10 text-blue-100 font-light"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            >
              {t.subtitle}
            </motion.p>
          </motion.div>

          {/* Animated feature cards with hover effects */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            {[
              { icon: Home, text: t.area, color: 'from-green-400 to-blue-500' },
              { icon: MapPin, text: t.location, color: 'from-blue-400 to-purple-500' },
              { icon: Calendar, text: t.legalStatus, color: 'from-purple-400 to-pink-500' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  delay: 0.6 + index * 0.2,
                  duration: 0.8,
                  ease: "backOut"
                }}
                whileHover={{ 
                  scale: 1.08,
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                whileTap={{ scale: 0.95 }}
                className="group relative"
              >
                <div className="bg-white/15 backdrop-blur-md rounded-2xl p-6 border border-white/30 hover:border-white/50 transition-all duration-500 overflow-hidden">
                  {/* Animated background gradient */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                  >
                    <item.icon className="w-10 h-10 mb-4 mx-auto text-white group-hover:text-blue-200 transition-colors duration-300" />
                  </motion.div>
                  <p className="text-sm font-semibold text-white/90 group-hover:text-white transition-colors duration-300">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Enhanced CTA button */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <motion.button
              onClick={scrollToNextSection}
              className="relative group bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white px-10 py-5 rounded-full text-lg font-bold transition-all duration-500 shadow-2xl overflow-hidden"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.5)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Animated background shine */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <span className="relative z-10 flex items-center gap-2">
                {t.viewDetails}
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.div>
              </span>
            </motion.button>
            <motion.p 
              className="text-sm mt-6 text-blue-200/80 font-mono"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {t.coordinates}
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ 
            y: [0, 12, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 2.5,
            ease: "easeInOut"
          }}
          className="cursor-pointer group"
          onClick={scrollToNextSection}
        >
          <div className="relative">
            <motion.div
              className="w-12 h-12 rounded-full border-2 border-white/50 group-hover:border-white flex items-center justify-center backdrop-blur-sm bg-white/10"
              whileHover={{ scale: 1.2 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-6 h-6 text-white/70 group-hover:text-white" />
            </motion.div>
            {/* Ripple effect */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-white/30"
              animate={{
                scale: [1, 1.8, 1],
                opacity: [0.5, 0, 0.5]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut"
              }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Slide indicator with animation */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.8 }}
        className="absolute left-8 top-1/2 transform -translate-y-1/2 z-20 hidden lg:block"
      >
        <div className="flex flex-col space-y-3">
          {propertyImages.map((_, index) => (
            <motion.div
              key={index}
              className={`w-3 h-3 rounded-full border-2 border-white/50 ${
                currentSlide === index ? 'bg-white' : 'bg-transparent'
              }`}
              animate={currentSlide === index ? { scale: [1, 1.3, 1] } : { scale: 1 }}
              transition={{ duration: 0.5 }}
            />
          ))}
        </div>
      </motion.div>
    </section>
  )
}