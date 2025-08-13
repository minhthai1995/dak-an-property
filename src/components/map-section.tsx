'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Navigation, Ruler, Clock } from 'lucide-react'

interface MapSectionProps {
  language: 'en' | 'vi'
}

export default function MapSection({ language }: MapSectionProps) {
  const [mapLoaded, setMapLoaded] = useState(false)

  const translations = {
    en: {
      title: 'Prime Location',
      subtitle: 'Strategic Position on Vo Nguyen Giap Coastal Road',
      coordinates: 'GPS Coordinates',
      address: 'Full Address',
      distance: 'Distance to Key Locations',
      directions: 'Get Directions',
      coordinatesValue: '15°55\'32.5"N 108°19\'08.4"E',
      addressValue: 'Plot 461, Map Sheet 07, Ha My Dong A Block, Dien Duong Ward, Dien Ban Town, Quang Nam Province (now Dien Ban Dong Ward, Da Nang City)',
      distances: [
        { name: 'Ha My Beach', distance: '450m', time: '5 min walk' },
        { name: 'Four Seasons Resort', distance: '0m', time: 'Adjacent' },
        { name: 'Radisson Blu Resort', distance: '850m', time: '10 min walk' },
        { name: 'Hoi An Ancient Town', distance: '8.2km', time: '15 min drive' },
        { name: 'Da Nang Airport', distance: '35km', time: '45 min drive' }
      ]
    },
    vi: {
      title: 'Vị Trí Đắc Địa',
      subtitle: 'Vị Trí Chiến Lược Trên Đường Ven Biển Võ Nguyên Giáp',
      coordinates: 'Tọa Độ GPS',
      address: 'Địa Chỉ Đầy Đủ',
      distance: 'Khoảng Cách Đến Các Điểm Quan Trọng',
      directions: 'Chỉ Đường',
      coordinatesValue: '15°55\'32.5"N 108°19\'08.4"E',
      addressValue: 'Thửa đất số 461, tờ bản đồ số 07, Khối phố Hà Mỹ Đông A, phường Điện Dương, thị xã Điện Bàn, tỉnh Quảng Nam (nay là phường Điện Bàn Đông, thành phố Đà Nẵng)',
      distances: [
        { name: 'Bãi biển Hà My', distance: '450m', time: '5 phút đi bộ' },
        { name: 'Four Seasons Resort', distance: '0m', time: 'Liền kề' },
        { name: 'Radisson Blu Resort', distance: '850m', time: '10 phút đi bộ' },
        { name: 'Phố cổ Hội An', distance: '8.2km', time: '15 phút lái xe' },
        { name: 'Sân bay Đà Nẵng', distance: '35km', time: '45 phút lái xe' }
      ]
    }
  }

  const t = translations[language]

  useEffect(() => {
    // Simulate map loading
    const timer = setTimeout(() => {
      setMapLoaded(true)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const openGoogleMaps = () => {
    const coordinates = '15.9257,108.3190'
    const url = `https://www.google.com/maps?q=${coordinates}`
    window.open(url, '_blank')
  }

  return (
    <section id="location" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Container */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="h-96 bg-gray-200 relative">
                {mapLoaded ? (
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3836.8377!2d108.31906!3d15.92573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDU1JzMyLjUiTiAxMDjCsDE5JzA4LjQiRQ!5e0!3m2!1sen!2s!4v1635000000000!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                  </div>
                )}
                <button
                  onClick={openGoogleMaps}
                  className="absolute top-4 right-4 bg-white shadow-lg rounded-lg p-2 hover:bg-gray-50 transition-colors"
                >
                  <Navigation className="w-5 h-5 text-gray-700" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Property Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Coordinates */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center mb-3">
                <MapPin className="w-5 h-5 text-blue-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">{t.coordinates}</h3>
              </div>
              <p className="text-gray-600 font-mono text-sm">{t.coordinatesValue}</p>
            </div>

            {/* Address */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center mb-3">
                <Navigation className="w-5 h-5 text-blue-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">{t.address}</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{t.addressValue}</p>
            </div>

            {/* Directions Button */}
            <button
              onClick={openGoogleMaps}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <Navigation className="w-5 h-5" />
              <span>{t.directions}</span>
            </button>
          </motion.div>
        </div>

        {/* Distance Information */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center">
              <Ruler className="w-6 h-6 mr-2 text-blue-600" />
              {t.distance}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {t.distances.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-4 border border-gray-200 rounded-xl hover:shadow-md transition-shadow"
                >
                  <MapPin className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <h4 className="font-semibold text-gray-900 mb-2">{item.name}</h4>
                  <p className="text-blue-600 font-bold text-lg mb-1">{item.distance}</p>
                  <p className="text-gray-500 text-sm flex items-center justify-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {item.time}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}