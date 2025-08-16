# UMH Trading - Wholesale Solutions Website

A modern, responsive Next.js website for UMH Trading, featuring a comprehensive showcase of wholesale services with interactive elements, 3D animations, and a beautiful red and white color theme.

## Features

- **Modern Design**: Clean, professional design with red and white color scheme
- **Responsive Layout**: Fully responsive across all devices and screen sizes
- **Interactive Service Cards**: Click on service cards to view detailed information in modal popups
- **3D Animations**: Smooth animations and hover effects using Framer Motion
- **Modern UI Libraries**: Built with Tailwind CSS, Flowbite, and Heroicons
- **Performance Optimized**: Built with Next.js 14 for optimal performance

## Services Showcased

1. Furniture & Bedding
2. Catering & Hotels Accessories
3. Home Accessories
4. Garden Accessories
5. Fittings and Accessories for Bathrooms and Kitchens
6. Electrical & Electronics Accessories
7. Medical & Health Care Equipment
8. Industrial & Building Materials
9. Industrial Machinery & Other Machinery
10. Agriculture & Equipment
11. Tourist Accessories and Tents
12. Health & Beauty
13. Kids Toys & Adults Use & Baby Accessories
14. Pets And Animals Accessories
15. Detergents, Cleaning, Packings, Carrier Bags & Shopping Bags
16. Furniture and Decoration For Hotels and Villas
17. Commercial Buildings, Stadiums Shopping Centres, Factories, Warehouses & Airports

## Technologies Used

- **Next.js 14**: React framework for production
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library for React
- **Flowbite**: Component library
- **Heroicons**: Beautiful hand-crafted SVG icons
- **React Three Fiber**: 3D graphics library

## Getting Started

### Prerequisites

- Node.js 18+ installed on your machine
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd umhtrading
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
umhtrading/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main homepage component
├── public/                  # Static assets
├── next.config.js           # Next.js configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Project dependencies
```

## Customization

### Colors
The color theme can be customized in `tailwind.config.js`. The current theme uses:
- Primary: Red shades (from light pink to dark red)
- Secondary: Gray shades for neutral elements

### Services
To add or modify services, edit the `services` array in `app/page.tsx`.

### Animations
Custom animations are defined in `app/globals.css` and can be modified or extended as needed.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is proprietary and belongs to UMH Trading.