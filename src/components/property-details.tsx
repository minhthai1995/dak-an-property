'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Home, MapPin, Building, ChevronRight } from 'lucide-react'

interface PropertyDetailsProps {
  language: 'en' | 'vi'
}

export default function PropertyDetails({ language }: PropertyDetailsProps) {
  const [activeTab, setActiveTab] = useState('overview')
  const [hasAnimated, setHasAnimated] = useState(false)

  const translations = {
    en: {
      title: 'Property Details',
      subtitle: 'Comprehensive Information About This Premium Development Land',
      tabs: {
        overview: 'Overview',
        legal: 'Legal Documents',
        dimensions: 'Dimensions & Layout',
        planning: 'Planning & Zoning'
      },
      overview: {
        title: 'Property Overview',
        totalArea: 'Total Land Area',
        totalAreaValue: '7,990 m²',
        breakdown: 'Land Use Breakdown:',
        residentialUrban: 'Urban Residential Land: 5,130 m²',
        construction: 'Construction Land: 1,355 m²',
        landscaping: 'Landscaping Land: 1,000 m²',
        greenBelt: 'Green Belt Area: 500 m²',
        location: 'Prime coastal location on Vo Nguyen Giap Street',
        features: [
          'Waterfront access with 27m road frontage',
          'Adjacent to Four Seasons Resort The Nam Hai',
          'Complete infrastructure and utilities',
          'High-end residential and tourism area'
        ]
      },
      legal: {
        title: 'Legal Documentation',
        certificate: 'Land Use Rights Certificate',
        certificateNumber: 'Certificate No: CC827974',
        capas: 'Capas Registration: CT12883',
        issuedBy: 'Issued by: Department of Natural Resources and Environment, Quang Nam Province',
        issuedDate: 'Issue Date: July 29, 2016',
        originalOwner: 'Original Owner: Phuoc Tien General Trading Co., Ltd.',
        currentOwner: 'Current Owner: Dak An Tourism and Service Co., Ltd.',
        transferDate: 'Transfer Date: September 19, 2019',
        status: 'Legal Status: Full ownership rights with perpetual use for residential land'
      },
      dimensions: {
        title: 'Dimensions & Layout',
        shape: 'Land Shape: Irregular polygon',
        frontage: 'Road Frontage',
        frontageValue: '77.5m (West/Southwest facing)',
        rear: 'Rear Boundary',
        rearValue: '61.04m (East/Northeast facing)',
        sides: 'Side Boundaries',
        sideNorth: 'North side: 120.77m',
        sideSouth: 'South side: 166.6m',
        adjacencies: 'Adjacent to:',
        adjacentList: [
          'Vo Nguyen Giap Road (27m wide including sidewalk)',
          'Four Seasons Resort The Nam Hai (direct adjacency)',
          '1m dirt road (south boundary, currently non-existent)'
        ]
      },
      planning: {
        title: 'Planning & Zoning',
        designation: 'Land Use Designation',
        tourism: 'Tourism Development Land: 2,355 m²',
        residential: 'Residential Land: 5,635 m²',
        buildingDensity: 'Building Density: 25%',
        maxHeight: 'Maximum Height: 25 floors',
        additional: 'Additional Development Rights',
        additionalArea: 'Additional 3,688 m² commercial land available for consolidation',
        totalPotential: 'Total Potential Area: 12,211.4 m²',
        legalBasis: 'Legal Basis: Resolution 171 (2024)'
      }
    },
    vi: {
      title: 'Chi Tiết Bất Động Sản',
      subtitle: 'Thông Tin Toàn Diện Về Khu Đất Phát Triển Cao Cấp',
      tabs: {
        overview: 'Tổng Quan',
        legal: 'Giấy Tờ Pháp Lý',
        dimensions: 'Kích Thước & Bố Trí',
        planning: 'Quy Hoạch & Phân Vùng'
      },
      overview: {
        title: 'Tổng Quan BĐS',
        totalArea: 'Tổng Diện Tích Đất',
        totalAreaValue: '7,990 m²',
        breakdown: 'Phân Chia Mục Đích Sử Dụng:',
        residentialUrban: 'Đất ở tại đô thị: 5,130 m²',
        construction: 'Đất xây dựng: 1,355 m²',
        landscaping: 'Đất cây lâu năm: 1,000 m²',
        greenBelt: 'Vệt cây xanh: 500 m²',
        location: 'Vị trí ven biển đắc địa trên đường Võ Nguyên Giáp',
        features: [
          'Mặt tiền đường 27m, tiếp cận bờ biển',
          'Liền kề Four Seasons Resort The Nam Hai',
          'Hạ tầng và tiện ích hoàn chỉnh',
          'Khu vực dân cư cao cấp và du lịch'
        ]
      },
      legal: {
        title: 'Giấy Tờ Pháp Lý',
        certificate: 'Giấy Chứng Nhận Quyền Sử Dụng Đất',
        certificateNumber: 'Số GCN: CC827974',
        capas: 'Số vào sổ capas: CT12883',
        issuedBy: 'Cấp bởi: Sở Tài nguyên và Môi trường tỉnh Quảng Nam',
        issuedDate: 'Ngày cấp: 29 tháng 07 năm 2016',
        originalOwner: 'Chủ sở hữu ban đầu: Công ty TNHH Thương mại Tổng hợp Phước Tiến',
        currentOwner: 'Chủ sở hữu hiện tại: Công ty TNHH Khu du lịch và Dịch vụ Đak An',
        transferDate: 'Ngày chuyển nhượng: 19 tháng 09 năm 2019',
        status: 'Tình trạng pháp lý: Quyền sở hữu đầy đủ với thời hạn lâu dài cho đất ở'
      },
      dimensions: {
        title: 'Kích Thước & Bố Trí',
        shape: 'Hình dáng lô đất: Không vuông vức',
        frontage: 'Mặt Tiền Đường',
        frontageValue: '77.5m (hướng Tây/Tây Nam)',
        rear: 'Mặt Hậu',
        rearValue: '61.04m (hướng Đông/Đông Bắc)',
        sides: 'Các Cạnh Bên',
        sideNorth: 'Cạnh Bắc: 120.77m',
        sideSouth: 'Cạnh Nam: 166.6m',
        adjacencies: 'Giáp với:',
        adjacentList: [
          'Đường Võ Nguyên Giáp (rộng 27m bao gồm vỉa hè)',
          'Four Seasons Resort The Nam Hai (giáp trực tiếp)',
          'Đường đất 1m (ranh Nam, hiện không tồn tại)'
        ]
      },
      planning: {
        title: 'Quy Hoạch & Phân Vùng',
        designation: 'Phân Loại Đất',
        tourism: 'Đất du lịch: 2,355 m²',
        residential: 'Đất ở: 5,635 m²',
        buildingDensity: 'Mật độ xây dựng: 25%',
        maxHeight: 'Chiều cao tối đa: 25 tầng',
        additional: 'Quyền Phát Triển Bổ Sung',
        additionalArea: 'Thêm 3,688 m² đất thương mại có thể gộp',
        totalPotential: 'Tổng diện tích tiềm năng: 12,211.4 m²',
        legalBasis: 'Cơ sở pháp lý: Nghị Quyết 171 năm 2024'
      }
    }
  }

  const t = translations[language]

  const tabs = [
    { id: 'overview', label: t.tabs.overview, icon: Home, color: 'from-green-400 to-blue-500' },
    { id: 'legal', label: t.tabs.legal, icon: FileText, color: 'from-blue-400 to-purple-500' },
    { id: 'dimensions', label: t.tabs.dimensions, icon: MapPin, color: 'from-purple-400 to-pink-500' },
    { id: 'planning', label: t.tabs.planning, icon: Building, color: 'from-pink-400 to-red-500' }
  ]



  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <motion.div 
            initial={{ opacity: 0, x: 50, rotateY: -15 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            exit={{ opacity: 0, x: -50, rotateY: 15 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              <motion.div 
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                {/* Total Area Card with animation */}
                <motion.div 
                  className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 mb-8 border border-blue-200 relative overflow-hidden"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 20px 40px rgba(59, 130, 246, 0.15)"
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Animated background pattern */}
                  <motion.div
                    className="absolute top-0 right-0 w-32 h-32 bg-blue-200/30 rounded-full -mr-16 -mt-16"
                    animate={{ 
                      rotate: 360,
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                      scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                    }}
                  />
                  <motion.h4 
                    className="text-xl font-semibold text-blue-900 mb-3 relative z-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {t.overview.totalArea}
                  </motion.h4>
                  <motion.p 
                    className="text-4xl font-bold text-blue-600 relative z-10"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, type: "spring", bounce: 0.4 }}
                  >
                    {t.overview.totalAreaValue}
                  </motion.p>
                </motion.div>

                <motion.h4 
                  className="text-lg font-semibold text-gray-900 mb-6"
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  {t.overview.breakdown}
                </motion.h4>
                
                <motion.ul 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
                  className="space-y-4"
                >
                  {[
                    { text: t.overview.residentialUrban, color: 'bg-green-500' },
                    { text: t.overview.construction, color: 'bg-blue-500' },
                    { text: t.overview.landscaping, color: 'bg-orange-500' },
                    { text: t.overview.greenBelt, color: 'bg-emerald-500' }
                  ].map((item, index) => (
                    <motion.li 
                      key={index}
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.5, ease: "backOut", delay: index * 0.1 }}
                      className="flex items-center group"
                      whileHover={{ x: 10 }}
                    >
                      <motion.div 
                        className={`w-4 h-4 ${item.color} rounded-full mr-4 relative`}
                        animate={{ 
                          scale: [1, 1.2, 1],
                          rotate: [0, 180, 360]
                        }}
                        transition={{ 
                          delay: index * 0.2,
                          duration: 2,
                          repeat: Infinity,
                          repeatDelay: 5
                        }}
                      >
                        <motion.div
                          className={`absolute inset-0 ${item.color} rounded-full`}
                          animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                          transition={{ 
                            delay: index * 0.2,
                            duration: 2,
                            repeat: Infinity,
                            repeatDelay: 5
                          }}
                        />
                      </motion.div>
                      <span className="text-gray-700 group-hover:text-gray-900 transition-colors font-medium">
                        {item.text}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <motion.h4 
                  className="text-lg font-semibold text-gray-900 mb-6"
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, ease: "backOut" }}
                >
                  Key Features
                </motion.h4>
                <motion.ul 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
                  className="space-y-4"
                >
                  {t.overview.features.map((feature, index) => (
                    <motion.li 
                      key={index} 
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.5, ease: "backOut", delay: index * 0.1 }}
                      className="flex items-start group"
                      whileHover={{ x: 10 }}
                    >
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ 
                          delay: index * 0.3,
                          duration: 2,
                          repeat: Infinity,
                          repeatDelay: 3
                        }}
                      >
                        <ChevronRight className="w-5 h-5 text-blue-600 mr-4 mt-0.5 group-hover:text-blue-700 transition-colors" />
                      </motion.div>
                      <span className="text-gray-700 group-hover:text-gray-900 transition-colors font-medium leading-relaxed">
                        {feature}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, ease: "backOut" }}
                  className="mt-8 p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl border border-gray-200 relative overflow-hidden"
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div
                    className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-500"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 0.8, duration: 1.5 }}
                  />
                  <p className="text-gray-700 italic font-medium leading-relaxed relative z-10">
                    {t.overview.location}
                  </p>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        )

      case 'legal':
        return (
          <div className="space-y-6">
            <div className="bg-green-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <FileText className="w-6 h-6 text-green-600 mr-2" />
                <h4 className="text-xl font-semibold text-green-900">{t.legal.certificate}</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{t.legal.certificateNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">{t.legal.capas}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">{t.legal.issuedBy}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">{t.legal.issuedDate}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{t.legal.originalOwner}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">{t.legal.currentOwner}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">{t.legal.transferDate}</p>
                  </div>
                  <div className="pt-2">
                    <p className="text-sm font-medium text-green-700 bg-green-100 px-3 py-2 rounded">
                      {t.legal.status}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'dimensions':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Land Measurements</h4>
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm font-medium text-gray-600 mb-1">{t.dimensions.frontage}</p>
                    <p className="text-lg font-semibold text-gray-900">{t.dimensions.frontageValue}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm font-medium text-gray-600 mb-1">{t.dimensions.rear}</p>
                    <p className="text-lg font-semibold text-gray-900">{t.dimensions.rearValue}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm font-medium text-gray-600 mb-2">{t.dimensions.sides}</p>
                    <p className="text-gray-700">{t.dimensions.sideNorth}</p>
                    <p className="text-gray-700">{t.dimensions.sideSouth}</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">{t.dimensions.adjacencies}</h4>
                <ul className="space-y-3">
                  {t.dimensions.adjacentList.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 mt-2"></div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm font-medium text-blue-900">{t.dimensions.shape}</p>
                </div>
              </div>
            </div>
          </div>
        )

      case 'planning':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">{t.planning.designation}</h4>
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-lg p-4">
                    <p className="text-blue-900 font-medium">{t.planning.tourism}</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-4">
                    <p className="text-green-900 font-medium">{t.planning.residential}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600">{t.planning.buildingDensity}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600">{t.planning.maxHeight}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">{t.planning.additional}</h4>
                <div className="space-y-4">
                  <div className="bg-orange-50 rounded-lg p-4">
                    <p className="text-orange-900 font-medium">{t.planning.additionalArea}</p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-4">
                    <p className="text-purple-900 font-medium">{t.planning.totalPotential}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">{t.planning.legalBasis}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <section id="property-details" className="py-20 bg-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 -left-20 w-96 h-96 bg-blue-50 rounded-full opacity-50"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute bottom-20 -right-20 w-96 h-96 bg-purple-50 rounded-full opacity-50"
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0]
          }}
          transition={{ 
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-16"
          onViewportEnter={() => setHasAnimated(true)}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent"
            animate={hasAnimated ? {
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
            } : {}}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              backgroundSize: '200% 200%'
            }}
          >
            {t.title}
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {t.subtitle}
          </motion.p>
        </motion.div>

        <motion.div 
          className="bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-sm border border-white/50 relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.9, rotateX: 15 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          {/* Animated border gradient */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-blue-400/20 rounded-3xl"
            animate={{
              background: [
                'linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1), rgba(59, 130, 246, 0.1))',
                'linear-gradient(45deg, rgba(147, 51, 234, 0.1), rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1))',
                'linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1), rgba(59, 130, 246, 0.1))'
              ]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Tab Navigation with enhanced animations */}
          <motion.div 
            className="flex flex-wrap justify-center mb-12 relative"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="flex bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-gray-200/50">
              {tabs.map((tab, index) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center space-x-3 px-6 py-4 font-semibold rounded-xl transition-all duration-500 ${
                    activeTab === tab.id
                      ? 'text-white shadow-lg'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                  }`}
                  whileHover={{ 
                    scale: 1.05,
                    y: -2
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {/* Active tab background */}
                  {activeTab === tab.id && (
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${tab.color} rounded-xl`}
                      layoutId="activeTab"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.8 }}
                    />
                  )}
                  
                  {/* Icon with animation */}
                  <motion.div
                    className="relative z-10"
                    animate={activeTab === tab.id ? { 
                      rotate: [0, 360],
                      scale: [1, 1.2, 1]
                    } : {}}
                    transition={{ duration: 0.8 }}
                  >
                    <tab.icon className="w-5 h-5" />
                  </motion.div>
                  
                  <span className="relative z-10">{tab.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Tab Content with AnimatePresence for smooth transitions */}
          <div className="relative min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 50, rotateY: -15 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: -50, rotateY: 15 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                {renderTabContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}