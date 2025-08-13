'use client'

import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react'

interface FooterProps {
  language: 'en' | 'vi'
}

export default function Footer({ language }: FooterProps) {
  const translations = {
    en: {
      company: 'Đak An Property',
      description: 'Premium coastal real estate development in Da Nang, Vietnam. Offering exclusive investment opportunities with world-class amenities.',
      quickLinks: 'Quick Links',
      contact: 'Contact Information',
      legal: 'Legal',
      links: {
        home: 'Home',
        property: 'Property Details',
        location: 'Location',
        contact: 'Contact'
      },
      contactInfo: {
        phone: '+84 789 223 153',
        email: 'thikhanhha.ngo@gmail.com',
        address: 'Vo Nguyen Giap Street, Dien Ban Dong Ward, Da Nang City, Vietnam'
      },
      legalLinks: {
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        disclaimer: 'Disclaimer'
      },
      copyright: '© 2024 Đak An Property. All rights reserved.',
      coordinates: 'GPS: 15°55\'32.5"N 108°19\'08.4"E'
    },
    vi: {
      company: 'Đak An Property',
      description: 'Phát triển bất động sản ven biển cao cấp tại Đà Nẵng, Việt Nam. Cung cấp cơ hội đầu tư độc quyền với tiện ích đẳng cấp thế giới.',
      quickLinks: 'Liên Kết Nhanh',
      contact: 'Thông Tin Liên Hệ',
      legal: 'Pháp Lý',
      links: {
        home: 'Trang Chủ',
        property: 'Chi Tiết BĐS',
        location: 'Vị Trí',
        contact: 'Liên Hệ'
      },
      contactInfo: {
        phone: '+84 789 223 153',
        email: 'thikhanhha.ngo@gmail.com',
        address: 'Đường Võ Nguyên Giáp, Phường Điện Bàn Đông, TP Đà Nẵng, Việt Nam'
      },
      legalLinks: {
        privacy: 'Chính Sách Bảo Mật',
        terms: 'Điều Khoản Dịch Vụ',
        disclaimer: 'Tuyên Bố Miễn Trừ'
      },
      copyright: '© 2024 Đak An Property. Tất cả quyền được bảo lưu.',
      coordinates: 'GPS: 15°55\'32.5"N 108°19\'08.4"E'
    }
  }

  const t = translations[language]

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-blue-400 mb-4">{t.company}</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">{t.description}</p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-900 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">{t.quickLinks}</h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection('hero')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {t.links.home}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('property-details')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {t.links.property}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('location')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {t.links.location}
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {t.links.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">{t.contact}</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <Phone className="w-5 h-5 text-blue-400 mr-3 mt-0.5" />
                <div>
                  <a
                    href={`tel:${t.contactInfo.phone}`}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {t.contactInfo.phone}
                  </a>
                  <p className="text-sm text-gray-400">WhatsApp / Zalo</p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="w-5 h-5 text-blue-400 mr-3 mt-0.5" />
                <a
                  href={`mailto:${t.contactInfo.email}`}
                  className="text-gray-300 hover:text-white transition-colors break-all"
                >
                  {t.contactInfo.email}
                </a>
              </div>
              <div className="flex items-start">
                <MapPin className="w-5 h-5 text-blue-400 mr-3 mt-0.5" />
                <div>
                  <p className="text-gray-300">{t.contactInfo.address}</p>
                  <p className="text-sm text-gray-400 mt-1">{t.coordinates}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">{t.copyright}</p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                {t.legalLinks.privacy}
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                {t.legalLinks.terms}
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                {t.legalLinks.disclaimer}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}