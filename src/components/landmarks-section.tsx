'use client'

import { motion } from 'framer-motion'
import { 
  MapPin, 
  Building, 
  Waves, 
  GraduationCap, 
  ShoppingBag, 
  Plane,
  Clock,
  Star
} from 'lucide-react'

interface LandmarksSectionProps {
  language: 'en' | 'vi'
}

export default function LandmarksSection({ language }: LandmarksSectionProps) {
  const translations = {
    en: {
      title: 'Nearby Landmarks & Amenities',
      subtitle: 'Premium Location Surrounded by World-Class Facilities',
      categories: {
        resorts: 'Luxury Resorts',
        beaches: 'Beaches',
        shopping: 'Shopping & Entertainment',
        education: 'Education',
        transportation: 'Transportation'
      },
      landmarks: [
        {
          name: 'Four Seasons Resort The Nam Hai',
          category: 'resorts',
          distance: '0m',
          time: 'Adjacent',
          description: '5-star beachfront resort',
          rating: 5
        },
        {
          name: 'Ha My Beach',
          category: 'beaches',
          distance: '450m',
          time: '5 min walk',
          description: 'Pristine white sand beach',
          rating: 5
        },
        {
          name: 'Radisson Blu Resort Hoi An',
          category: 'resorts',
          distance: '850m',
          time: '10 min walk',
          description: '5-star luxury beach resort',
          rating: 5
        },
        {
          name: 'Le Belhamy Hoi An',
          category: 'resorts',
          distance: '100m',
          time: '2 min walk',
          description: 'Boutique luxury resort',
          rating: 5
        },
        {
          name: 'Wyndham Beachfront Resort',
          category: 'resorts',
          distance: '1.0km',
          time: '12 min walk',
          description: 'International hotel chain',
          rating: 4
        },
        {
          name: 'Malibu MGM Hoi An',
          category: 'resorts',
          distance: '1.1km',
          time: '13 min walk',
          description: 'Luxury beachfront hotel',
          rating: 4
        },
        {
          name: 'Grand Mercure Hoi An',
          category: 'resorts',
          distance: '1.4km',
          time: '17 min walk',
          description: 'Premium resort & spa',
          rating: 4
        },
        {
          name: 'The Pearl Hoi An',
          category: 'resorts',
          distance: '1.7km',
          time: '5 min drive',
          description: 'Boutique beach resort',
          rating: 4
        },
        {
          name: 'La Queenara Hoi An',
          category: 'resorts',
          distance: '1.7km',
          time: '5 min drive',
          description: 'Luxury resort & spa',
          rating: 4
        },
        {
          name: 'An Bang Beach',
          category: 'beaches',
          distance: '3.2km',
          time: '8 min drive',
          description: 'Popular surfing beach',
          rating: 4
        },
        {
          name: 'Lotte Cinema Hoi An',
          category: 'shopping',
          distance: '2.5km',
          time: '6 min drive',
          description: 'Modern cinema complex',
          rating: 4
        },
        {
          name: 'Sky Line Hill International School',
          category: 'education',
          distance: '1.5km',
          time: '4 min drive',
          description: 'International education',
          rating: 4
        },
        {
          name: 'Hoi An International School',
          category: 'education',
          distance: '6.9km',
          time: '15 min drive',
          description: 'Premium international school',
          rating: 5
        },
        {
          name: 'Hoi An Ancient Town',
          category: 'shopping',
          distance: '8.2km',
          time: '20 min drive',
          description: 'UNESCO World Heritage Site',
          rating: 5
        },
        {
          name: 'Casamia Hoi An',
          category: 'shopping',
          distance: '8.8km',
          time: '22 min drive',
          description: 'Luxury shopping center',
          rating: 4
        },
        {
          name: 'Shilla Monogram Danang',
          category: 'resorts',
          distance: '6.5km',
          time: '15 min drive',
          description: 'Premium hotel',
          rating: 4
        },
        {
          name: 'Da Nang International Airport',
          category: 'transportation',
          distance: '35km',
          time: '45 min drive',
          description: 'International airport',
          rating: 4
        }
      ]
    },
    vi: {
      title: 'Địa Điểm Nổi Bật & Tiện Ích Lân Cận',
      subtitle: 'Vị Trí Cao Cấp Được Bao Quanh Bởi Các Cơ Sở Đẳng Cấp Thế Giới',
      categories: {
        resorts: 'Resort Cao Cấp',
        beaches: 'Bãi Biển',
        shopping: 'Mua Sắm & Giải Trí',
        education: 'Giáo Dục',
        transportation: 'Giao Thông'
      },
      landmarks: [
        {
          name: 'Four Seasons Resort The Nam Hai',
          category: 'resorts',
          distance: '0m',
          time: 'Liền kề',
          description: 'Resort 5 sao mặt biển',
          rating: 5
        },
        {
          name: 'Bãi biển Hà My',
          category: 'beaches',
          distance: '450m',
          time: '5 phút đi bộ',
          description: 'Bãi biển cát trắng tuyệt đẹp',
          rating: 5
        },
        {
          name: 'Radisson Blu Resort Hội An',
          category: 'resorts',
          distance: '850m',
          time: '10 phút đi bộ',
          description: 'Resort biển 5 sao cao cấp',
          rating: 5
        },
        {
          name: 'Le Belhamy Hội An',
          category: 'resorts',
          distance: '100m',
          time: '2 phút đi bộ',
          description: 'Resort boutique cao cấp',
          rating: 5
        },
        {
          name: 'Wyndham Beachfront Resort',
          category: 'resorts',
          distance: '1.0km',
          time: '12 phút đi bộ',
          description: 'Chuỗi khách sạn quốc tế',
          rating: 4
        },
        {
          name: 'Malibu MGM Hội An',
          category: 'resorts',
          distance: '1.1km',
          time: '13 phút đi bộ',
          description: 'Khách sạn mặt biển cao cấp',
          rating: 4
        },
        {
          name: 'Grand Mercure Hội An',
          category: 'resorts',
          distance: '1.4km',
          time: '17 phút đi bộ',
          description: 'Resort & spa cao cấp',
          rating: 4
        },
        {
          name: 'The Pearl Hội An',
          category: 'resorts',
          distance: '1.7km',
          time: '5 phút lái xe',
          description: 'Resort biển boutique',
          rating: 4
        },
        {
          name: 'La Queenara Hội An',
          category: 'resorts',
          distance: '1.7km',
          time: '5 phút lái xe',
          description: 'Resort & spa cao cấp',
          rating: 4
        },
        {
          name: 'Bãi biển An Bàng',
          category: 'beaches',
          distance: '3.2km',
          time: '8 phút lái xe',
          description: 'Bãi biển lướt sóng nổi tiếng',
          rating: 4
        },
        {
          name: 'Lotte Cinema Hội An',
          category: 'shopping',
          distance: '2.5km',
          time: '6 phút lái xe',
          description: 'Rạp chiếu phim hiện đại',
          rating: 4
        },
        {
          name: 'Trường quốc tế Sky Line Hill',
          category: 'education',
          distance: '1.5km',
          time: '4 phút lái xe',
          description: 'Giáo dục quốc tế',
          rating: 4
        },
        {
          name: 'Hội An International School',
          category: 'education',
          distance: '6.9km',
          time: '15 phút lái xe',
          description: 'Trường quốc tế cao cấp',
          rating: 5
        },
        {
          name: 'Phố cổ Hội An',
          category: 'shopping',
          distance: '8.2km',
          time: '20 phút lái xe',
          description: 'Di sản văn hóa thế giới UNESCO',
          rating: 5
        },
        {
          name: 'Casamia Hội An',
          category: 'shopping',
          distance: '8.8km',
          time: '22 phút lái xe',
          description: 'Trung tâm mua sắm cao cấp',
          rating: 4
        },
        {
          name: 'Shilla Monogram Đà Nẵng',
          category: 'resorts',
          distance: '6.5km',
          time: '15 phút lái xe',
          description: 'Khách sạn cao cấp',
          rating: 4
        },
        {
          name: 'Sân bay Quốc tế Đà Nẵng',
          category: 'transportation',
          distance: '35km',
          time: '45 phút lái xe',
          description: 'Sân bay quốc tế',
          rating: 4
        }
      ]
    }
  }

  const t = translations[language]

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'resorts':
        return Building
      case 'beaches':
        return Waves
      case 'shopping':
        return ShoppingBag
      case 'education':
        return GraduationCap
      case 'transportation':
        return Plane
      default:
        return MapPin
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'resorts':
        return 'bg-blue-500'
      case 'beaches':
        return 'bg-cyan-500'
      case 'shopping':
        return 'bg-purple-500'
      case 'education':
        return 'bg-green-500'
      case 'transportation':
        return 'bg-orange-500'
      default:
        return 'bg-gray-500'
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ))
  }

  const categories = ['resorts', 'beaches', 'shopping', 'education', 'transportation']

  return (
    <section className="py-20 bg-gray-50">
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

        {categories.map((category, categoryIndex) => {
          const categoryLandmarks = t.landmarks.filter(landmark => landmark.category === category)
          if (categoryLandmarks.length === 0) return null

          const Icon = getCategoryIcon(category)
          const colorClass = getCategoryColor(category)

          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center mb-6">
                <div className={`${colorClass} rounded-full p-3 mr-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {t.categories[category as keyof typeof t.categories]}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {categoryLandmarks.map((landmark, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-semibold text-gray-900 text-sm leading-tight">
                        {landmark.name}
                      </h4>
                      <div className="flex items-center ml-2">
                        {renderStars(landmark.rating)}
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm mb-4">{landmark.description}</p>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 text-blue-600 mr-2" />
                          <span className="text-blue-600 font-bold text-lg">
                            {landmark.distance}
                          </span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 text-gray-500 mr-2" />
                          <span className="text-gray-500 text-sm">
                            {landmark.time}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}