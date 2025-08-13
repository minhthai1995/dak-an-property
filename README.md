# Đak An Property Website

A modern, responsive website for premium coastal real estate in Da Nang, Vietnam. Features bilingual support (English/Vietnamese), interactive maps, property details, and contact forms.

## Features

- **Bilingual Support**: Toggle between English and Vietnamese languages
- **Interactive Hero Section**: Image carousel with property highlights
- **Property Details**: Comprehensive tabbed information layout
- **Interactive Maps**: Google Maps integration with property location
- **Landmarks Section**: Nearby amenities and distances
- **Contact Form**: Validated form with React Hook Form and Zod
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **SEO Optimized**: Meta tags, structured data, and Open Graph support
- **Modern Animations**: Smooth transitions with Framer Motion

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety and better DX
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **React Hook Form** - Form handling and validation
- **Zod** - Runtime type validation
- **Swiper.js** - Modern slider/carousel
- **Lucide React** - Beautiful SVG icons

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint for code quality

## Property Information

**Location:** Vo Nguyen Giap Street, Dien Ban Dong Ward, Da Nang City
**GPS Coordinates:** 15°55'32.5"N 108°19'08.4"E
**Total Area:** 7,990 m²
**Legal Status:** Full documentation (Certificate CC827974)

### Key Features:
- Adjacent to Four Seasons Resort The Nam Hai
- 450m from Ha My Beach
- Tourism development land with building rights
- Maximum 25 floors, 25% building density
- Potential for 12,211.4 m² total development

## Contact Information

**Ha Ngo** - Property Consultant
- Phone: +84 789 223 153 (WhatsApp/Zalo)
- Email: thikhanhha.ngo@gmail.com

## Deployment

The website is optimized for static deployment on platforms like:
- Vercel (recommended)
- Netlify
- GitHub Pages
- Any static hosting provider

## Customization

### Adding New Images
Replace the placeholder images in the hero carousel by updating the `propertyImages` array in `/src/components/hero-section.tsx`

### Language Support
Add new language translations by extending the `translations` objects in each component.

### Styling
Modify the Tailwind CSS configuration in `tailwind.config.js` or update the CSS variables in `src/app/globals.css`

## License

© 2024 Đak An Tourism and Service Co., Ltd. All rights reserved.
