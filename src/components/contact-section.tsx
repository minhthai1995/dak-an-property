'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Phone, Mail, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react'

interface ContactSectionProps {
  language: 'en' | 'vi'
}

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

export default function ContactSection({ language }: ContactSectionProps) {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const translations = {
    en: {
      title: 'Get In Touch',
      subtitle: 'Ready to Learn More About This Premium Property?',
      contactInfo: 'Contact Information',
      form: {
        name: 'Full Name',
        email: 'Email Address',
        phone: 'Phone Number',
        message: 'Your Message',
        submit: 'Send Message',
        sending: 'Sending...',
        namePlaceholder: 'Enter your full name',
        emailPlaceholder: 'Enter your email address',
        phonePlaceholder: 'Enter your phone number',
        messagePlaceholder: 'Tell us about your interest in this property...'
      },
      contact: {
        phone: '+84 789 223 153',
        email: 'thikhanhha.ngo@gmail.com',
        address: 'Vo Nguyen Giap Street, Dien Ban Dong Ward, Da Nang City',
        name: 'Ha Ngo',
        title: 'Property Consultant'
      },
      messages: {
        success: 'Thank you! Your message has been sent successfully.',
        error: 'Sorry, there was an error sending your message. Please try again.',
        validation: {
          nameMin: 'Name must be at least 2 characters',
          emailInvalid: 'Please enter a valid email address',
          phoneMin: 'Please enter a valid phone number',
          messageMin: 'Message must be at least 10 characters'
        }
      }
    },
    vi: {
      title: 'Liên Hệ Với Chúng Tôi',
      subtitle: 'Sẵn Sàng Tìm Hiểu Thêm Về Bất Động Sản Cao Cấp Này?',
      contactInfo: 'Thông Tin Liên Hệ',
      form: {
        name: 'Họ và Tên',
        email: 'Địa Chỉ Email',
        phone: 'Số Điện Thoại',
        message: 'Tin Nhắn',
        submit: 'Gửi Tin Nhắn',
        sending: 'Đang gửi...',
        namePlaceholder: 'Nhập họ tên đầy đủ',
        emailPlaceholder: 'Nhập địa chỉ email',
        phonePlaceholder: 'Nhập số điện thoại',
        messagePlaceholder: 'Chia sẻ sự quan tâm của bạn về bất động sản này...'
      },
      contact: {
        phone: '+84 789 223 153',
        email: 'thikhanhha.ngo@gmail.com',
        address: 'Đường Võ Nguyên Giáp, Phường Điện Bàn Đông, TP Đà Nẵng',
        name: 'Hà Ngô',
        title: 'Tư Vấn Bất Động Sản'
      },
      messages: {
        success: 'Cảm ơn! Tin nhắn của bạn đã được gửi thành công.',
        error: 'Xin lỗi, có lỗi xảy ra khi gửi tin nhắn. Vui lòng thử lại.',
        validation: {
          nameMin: 'Tên phải có ít nhất 2 ký tự',
          emailInvalid: 'Vui lòng nhập địa chỉ email hợp lệ',
          phoneMin: 'Vui lòng nhập số điện thoại hợp lệ',
          messageMin: 'Tin nhắn phải có ít nhất 10 ký tự'
        }
      }
    }
  }

  const t = translations[language]

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema)
  })

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus('loading')
    
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // In a real application, you would send the data to your backend
      console.log('Form data:', data)
      
      setSubmitStatus('success')
      reset()
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
      }, 5000)
      
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitStatus('error')
      
      // Reset error message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
      }, 5000)
    }
  }

  return (
    <section id="contact" className="py-20 bg-white">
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-8">{t.contactInfo}</h3>
            
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-4">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{t.contact.name}</h4>
                    <p className="text-gray-600 text-sm">{t.contact.title}</p>
                  </div>
                </div>
                <a
                  href={`tel:${t.contact.phone}`}
                  className="text-blue-600 font-semibold text-lg hover:text-blue-700 transition-colors"
                >
                  {t.contact.phone}
                </a>
                <p className="text-gray-600 text-sm mt-1">WhatsApp / Zalo available</p>
              </div>

              <div className="bg-green-50 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Email</h4>
                  </div>
                </div>
                <a
                  href={`mailto:${t.contact.email}`}
                  className="text-green-600 font-semibold hover:text-green-700 transition-colors break-all"
                >
                  {t.contact.email}
                </a>
              </div>

              <div className="bg-purple-50 rounded-xl p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mr-4">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Location</h4>
                  </div>
                </div>
                <p className="text-gray-700">{t.contact.address}</p>
              </div>
            </div>

            {/* Property Image */}
            <div className="mt-8 rounded-xl overflow-hidden">
              <div
                className="w-full h-64 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop)' }}
                aria-label="Property Location"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gray-50 rounded-2xl p-8">
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-green-100 border border-green-200 rounded-lg flex items-center"
                >
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                  <p className="text-green-800">{t.messages.success}</p>
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-red-100 border border-red-200 rounded-lg flex items-center"
                >
                  <AlertCircle className="w-5 h-5 text-red-600 mr-3" />
                  <p className="text-red-800">{t.messages.error}</p>
                </motion.div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.form.name}
                  </label>
                  <input
                    type="text"
                    {...register('name')}
                    placeholder={t.form.namePlaceholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.form.email}
                  </label>
                  <input
                    type="email"
                    {...register('email')}
                    placeholder={t.form.emailPlaceholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.form.phone}
                  </label>
                  <input
                    type="tel"
                    {...register('phone')}
                    placeholder={t.form.phonePlaceholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t.form.message}
                  </label>
                  <textarea
                    rows={5}
                    {...register('message')}
                    placeholder={t.form.messagePlaceholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitStatus === 'loading'}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300 flex items-center justify-center space-x-2"
                >
                  {submitStatus === 'loading' ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      <span>{t.form.sending}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>{t.form.submit}</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}