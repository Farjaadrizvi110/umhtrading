'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Preloader from './components/Preloader'
import { 
  HomeIcon, 
  BuildingOfficeIcon, 
  WrenchScrewdriverIcon,
  HeartIcon,
  SparklesIcon,
  TruckIcon,
  BeakerIcon,
  CogIcon,
  SunIcon,
  GiftIcon,
  ShoppingBagIcon,
  BuildingStorefrontIcon,
  XMarkIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  Bars3Icon
} from '@heroicons/react/24/outline'

interface Service {
  id: number
  title: string
  description: string
  icon: React.ComponentType<any>
  image: string
  details: string[]
  subcategories?: {
    name: string
    image: string
  }[]
}

const services: Service[] = [
  {
    id: 1,
    title: "Furniture & Bedding",
    description: "Premium quality furniture and comfortable bedding solutions for homes and businesses.",
    icon: HomeIcon,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80",
    details: [
      "Living room furniture sets",
      "Bedroom furniture collections",
      "Office furniture solutions",
      "Premium mattresses and bedding",
      "Custom furniture designs"
    ],
    subcategories: [
      { name: "Bed", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300&q=80" },
      { name: "Mattress", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=300&q=80" },
      { name: "Folding Beds", image: "https://images.unsplash.com/photo-1631049035182-249067d7618e?w=300&q=80" },
      { name: "Sofas", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300&q=80" },
      { name: "Sofas Catalogue 2", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=300&q=80" },
      { name: "Leather Sofas", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&q=80" },
      { name: "Sofas & Furniture", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=300&q=80" },
      { name: "Dinning Tables", image: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=300&q=80" },
      { name: "Dinning Chair", image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=300&q=80" },
      { name: "Coffee Tables", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&q=80" },
      { name: "Coffee Tables Catalogue 2", image: "https://i.pinimg.com/736x/2f/58/03/2f58033271a5d316a37378192cc82393.jpg" },
      { name: "Luxury Coffee Tables", image: "https://i.pinimg.com/1200x/a5/f1/e3/a5f1e339939da34f30101125d8d0f9e4.jpg" },
      { name: "Coffee Table Sets", image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=300&q=80" },
      { name: "Home Office Chairs", image: "https://images.unsplash.com/photo-1541558869434-2840d308329a?w=300&q=80" },
      { name: "Home Office Desks", image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=300&q=80" },
      { name: "Office Furniture", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=300&q=80" },
      { name: "Office Furniture Catalogue 2", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=300&q=80" },
      { name: "Office Sofas and Chairs", image: "https://images.unsplash.com/photo-1586902279476-3244d8d18285?w=300&q=80" },
      { name: "Public Furniture", image: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=300&q=80" },
      { name: "Ottomans & Footstools", image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?w=300&q=80" },
      { name: "SMART Furniture", image: "https://i.pinimg.com/1200x/b3/6b/56/b36b56864241d0248a868e194b16dcba.jpg" },
      { name: "SMART Furniture Catalogue 2", image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=300&q=80" },
      { name: "Kids Furniture", image: "https://i.pinimg.com/1200x/79/f1/5b/79f15b6b47c6e41b3c2f5a7b31567200.jpg" },
      { name: "Marriage Hall Furniture", image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=300&q=80" },
      { name: "Hallway Tables", image: "https://i.pinimg.com/736x/4a/bc/12/4abc1257e48581aea92a8079f91d11e3.jpg" },
      { name: "Hallway Tables Catalogue 2", image: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=300&q=80" }
    ]
  },
  {
    id: 2,
    title: "Catering & Hotels Accessories",
    description: "Complete range of catering equipment and hotel accessories for hospitality industry.",
    icon: BuildingOfficeIcon,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=80",
    details: [
      "Commercial kitchen equipment",
      "Hotel room accessories",
      "Restaurant furniture",
      "Catering supplies",
      "Hospitality linens"
    ],
    subcategories: [
      { name: "Tableware", image: "https://i.pinimg.com/1200x/dd/b1/53/ddb153174a4a12110a156a5f0434fd25.jpg" },
      { name: "Tableware Catalogue 2", image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=300&q=80" },
      { name: "Tableware Catalogue 3", image: "https://i.pinimg.com/1200x/6f/42/03/6f42031066b68a93af764000785ba6da.jpg" },
      { name: "Buffet Equipment", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=300&q=80" },
      { name: "Catering Equipment", image: "https://i.pinimg.com/1200x/00/f0/7b/00f07b1672d9c36aaad8a0ecd3de22da.jpg" },
      { name: "Hotel Service Accessories", image: "https://i.pinimg.com/1200x/34/78/51/3478517bd5055a493aece12faf6da5a7.jpg" },
      { name: "Cookware", image: "https://i.pinimg.com/736x/81/95/ed/8195ed32c9ef7832209203972a555e3d.jpg" },
      { name: "Coffee Machines", image: "https://i.pinimg.com/736x/8b/71/e7/8b71e7a31f28250169082175e7b0b655.jpg" },
      { name: "Commercial Ovens and Bakery Accessories", image: "https://i.pinimg.com/736x/53/1d/ac/531dac361d0f79df1e5bdf56d0f60e64.jpg" },
      { name: "Commercial Oven", image: "https://i.pinimg.com/1200x/80/d7/1b/80d71bbb59967f357bec5c01ef1c3673.jpg" },
      { name: "Catering Equipment 2", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=300&q=80" },
      { name: "Commercial Cookers, Ovens and Catering Heaters", image: "https://i.pinimg.com/736x/0b/31/13/0b3113866a8a8d69d929abfd1d5e696b.jpg" },
      { name: "Commercial Refrigerators, Stoves and Kitchen Accessories", image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=300&q=80" },
      { name: "Commercial Refrigerators, Stoves and Kitchen Accessories Catalogue 2", image: "https://i.pinimg.com/1200x/b1/df/d9/b1dfd9342150c7600a063b80dd8646e7.jpg" },
      { name: "Commercial Dishwashers", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&q=80" },
      { name: "Commercial Dishwashers Catalogue 2", image: "https://i.pinimg.com/736x/a6/5c/86/a65c8634a66a7964a729e789feec1d2c.jpg" },
      { name: "Kitchen Shelves", image: "https://i.pinimg.com/1200x/99/34/af/9934afa48dc262ce264be0ad780f3e95.jpg" },
      { name: "Disposable Plates", image: "https://i.pinimg.com/1200x/c8/3b/7a/c83b7ad22a68d8bd10d22cb063a78523.jpg" }
    ]
  },
  {
    id: 3,
    title: "Home Accessories",
    description: "Stylish and functional home accessories to enhance your living spaces.",
    icon: SparklesIcon,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&q=80",
    details: [
      "Decorative items",
      "Lighting solutions",
      "Storage solutions",
      "Wall art and mirrors",
      "Seasonal decorations"
    ],
    subcategories: [
      { name: "Organisers, Laundry Baskets, Shelves", image: "https://plus.unsplash.com/premium_photo-1675744019226-469d159d1bf0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8T3JnYW5pc2VycyUyQyUyMExhdW5kcnklMjBCYXNrZXRzJTJDJTIwU2hlbHZlc3xlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Waste Bins", image: "https://plus.unsplash.com/premium_photo-1681487702577-9c13a36d5b98?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8V2FzdGUlMjBCaW5zfGVufDB8fDB8fHww" },
      { name: "Waste Bins and Others", image: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fFdhc3RlJTIwQmlucyUyMGFuZCUyME90aGVyc3xlbnwwfHwwfHx8MA%3D%3D" },
      { name: "House Accesories", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&q=80" },
      { name: "House Accesories Catalogue 2", image: "https://images.unsplash.com/photo-1643330940635-4beb465ff9c2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fEhvdXNlJTIwQWNjZXNvcmllcyUyMENhdGFsb2d1ZSUyMDJ8ZW58MHx8MHx8fDA%3D" },
      { name: "House Accesories Catalogue 3", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=300&q=80" },
      { name: "Kitchen Accessories", image: "https://images.unsplash.com/photo-1547822050-734933c7f16d?q=80&w=1744&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
      { name: "Kitchen Accessories Catalogue 2", image: "https://images.unsplash.com/photo-1584554760884-76635d131fef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGtpdGNoZW4lMjBBY2Nlc29yaWVzJTIwQ2F0YWxvZ3VlJTIwMnxlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Kitchen Accessories, Kettles, Scales", image: "https://plus.unsplash.com/premium_photo-1664391825760-17aacf4cb3b4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGtpdGNoZW4lMjBBY2Nlc29yaWVzJTIwQ2F0YWxvZ3VlJTIwMnxlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Trays and Pots", image: "https://plus.unsplash.com/premium_photo-1664391767569-946a298f4988?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dHJheSUyMGFuZCUyMHBvdHN8ZW58MHx8MHx8fDA%3D" },
      { name: "Mirrors and Frames", image: "https://images.unsplash.com/photo-1595455967759-5f1356993e53?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWlyb3IlMjBhbmQlMjBmcmFtZXN8ZW58MHx8MHx8fDA%3D" }
    ]
  },
  {
    id: 4,
    title: "Garden Accessories",
    description: "Beautiful garden accessories and outdoor furniture for your outdoor spaces.",
    icon: SunIcon,
    image: "https://plus.unsplash.com/premium_photo-1678652878688-e4638fbff9bb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8R2FyZGVuJTIwQWNjZXNzb3JpZXN8ZW58MHx8MHx8fDA%3D",
    details: [
      "Outdoor furniture sets",
      "Garden decorations",
      "Planters and pots",
      "Garden tools",
      "Outdoor lighting"
    ],
    subcategories: [
      { name: "Garden Umbrellas", image: "https://images.unsplash.com/photo-1591197131736-7f98c5fe3f89?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fEdhcmRlbiUyMFVtYnJlbGxhc3xlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Rattan Furniture", image: "https://plus.unsplash.com/premium_photo-1679520112257-f868838fc2ae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmF0dGFuJTIwZnVuaXR1cmV8ZW58MHx8MHx8fDA%3D" },
      { name: "Gazebos, Swings and Hammocks", image: "https://plus.unsplash.com/premium_photo-1684445035058-a710426f49b7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8R2F6ZWJvcyUyQyUyMFN3aW5ncyUyMGFuZCUyMEhhbW1vY2tzfGVufDB8fDB8fHww" },
      { name: "Garden Chairs", image: "https://plus.unsplash.com/premium_photo-1683586217826-f8496c0adec2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8R2FyZGVuJTIwQ2hhaXJzfGVufDB8fDB8fHww" },
      { name: "Outdoor Decorative Lighting", image: "https://images.unsplash.com/photo-1698241255956-ff8759135df2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8T3V0ZG9vciUyMERlY29yYXRpdmUlMjBMaWdodGluZ3xlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Corten Garden Lighting", image: "https://images.unsplash.com/photo-1648937166576-d073896e5ef3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Q29ydGVuJTIwR2FyZGVuJTIwTGlnaHRpbmd8ZW58MHx8MHx8fDA%3D" },
      { name: "Garden Water Features", image: "https://plus.unsplash.com/premium_photo-1733259613906-177d7b01bbdc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8R2FyZGVuJTIwV2F0ZXIlMjBGZWF0dXJlc3xlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Garden Fire Pits", image: "https://images.unsplash.com/photo-1735664781386-0546531e3bbf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8R2FyZGVuJTIwRmlyZSUyMFBpdHN8ZW58MHx8MHx8fDA%3D" },
      { name: "Corten Gas Fireplaces", image: "https://plus.unsplash.com/premium_photo-1661551420245-ad00e7f3170d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fENvcnRlbiUyMEdhcyUyMEZpcmVwbGFjZXN8ZW58MHx8MHx8fDA%3D" },
      { name: "Corten BBQ", image: "https://plus.unsplash.com/premium_photo-1693221705350-beb2c2c8778b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8QkJRfGVufDB8fDB8fHww" },
      { name: "Corten Planters", image: "https://images.unsplash.com/photo-1720745023838-a40a882f7043?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Q29ydGVuJTIwUGxhbnRlcnN8ZW58MHx8MHx8fDA%3D" },
      { name: "Corten Garden Edging", image: "https://images.unsplash.com/photo-1642676677233-9bc8e693dc28?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Q29ydGVuJTIwR2FyZGVuJTIwRWRnaW5nfGVufDB8fDB8fHww" },
      { name: "Garden Ornaments", image: "https://images.unsplash.com/photo-1675692009100-c77dfae079e5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8R2FyZGVuJTIwT3JuYW1lbnRzfGVufDB8fDB8fHww" }
    ]
  },
  {
    id: 5,
    title: "Fittings and Accessories for Bathrooms and Kitchens",
    description: "Modern fittings and accessories for bathrooms and kitchens.",
    icon: WrenchScrewdriverIcon,
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=500&q=80",
    details: [
      "Bathroom fixtures",
      "Kitchen fittings",
      "Faucets and taps",
      "Cabinet hardware",
      "Plumbing accessories"
    ],
    subcategories: [
      { name: "Bathtubs", image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=300&q=80" },
      { name: "Bathtubs Catalogue 2", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&q=80" },
      { name: "Bathtubs and Sinks", image: "https://images.unsplash.com/photo-1563298723-dcfebaa392e3?w=300&q=80" },
      { name: "Bathtubs and Sinks Catalogue 2", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&q=80" },
      { name: "Bathtubs and Shower Cabins", image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=300&q=80" },
      { name: "Bathtubs, Showers and Other Accessories", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&q=80" },
      { name: "Bathtubs with Hydromassage", image: "https://images.unsplash.com/photo-1621963195287-b49c72376f31?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fEJhdGh0dWJzJTIwd2l0aCUyMEh5ZHJvbWFzc2FnZXxlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Shower Cabins with Hydromassage", image: "https://images.unsplash.com/photo-1625801882087-f9291b8835d3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzl8fEJhdGh0dWJzJTIwd2l0aCUyMEh5ZHJvbWFzc2FnZXxlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Shower Cabins", image: "https://images.unsplash.com/photo-1723040217621-67865d3b7219?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fEJhdGh0dWJzJTIwd2l0aCUyMEh5ZHJvbWFzc2FnZXxlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Shower Cabins Catalogue 2", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&q=80" },
      { name: "Shower Cabins and Mirrors", image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=300&q=80" },
      { name: "Toilets", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&q=80" },
      { name: "SMART Toilets", image: "https://plus.unsplash.com/premium_photo-1664392164625-4f806c5f70f5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U01BUlQlMjBUb2lsZXRzLnxlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Shower Panels", image: "https://plus.unsplash.com/premium_photo-1674676471568-fb16a88ae9df?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8U01BUlQlMjBzaG93ZXIufGVufDB8fDB8fHww" },
      { name: "Kitchen Taps", image: "https://images.unsplash.com/photo-1629078692818-c5a0443f4ae3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8a2l0Y2hlbiUyMHRhcHxlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Bathroom Taps", image: "https://images.unsplash.com/photo-1719431942674-3583b3e908ba?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8U3RhbmRpbmclMjBCYXRocm9vbSUyMFRhcHN8ZW58MHx8MHx8fDA%3D" },
      { name: "Standing Bathroom Taps", image: "https://plus.unsplash.com/premium_photo-1733514433298-151391a415ab?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fFN0YW5kaW5nJTIwQmF0aHJvb20lMjBUYXBzfGVufDB8fDB8fHww" },
      { name: "Taps and Shower Heads", image: "https://images.unsplash.com/photo-1721522015313-b67d6a2673b2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHRvcCUyMGhlYWQlMjBzaG93ZXJ8ZW58MHx8MHx8fDA%3D" },
      { name: "Taps and Shower Heads Catalogue 2", image: "https://images.unsplash.com/photo-1722858812207-c55c00c83c7b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fHRvcCUyMGhlYWQlMjBzaG93ZXJ8ZW58MHx8MHx8fDA%3D" },
      { name: "Taps and Shower Heads Catalogue 3", image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=300&q=80" },
      { name: "Taps and Shower Heads Catalogue 4", image: "https://images.unsplash.com/photo-1671976610624-67e48b99e3d2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHRvcCUyMGhlYWQlMjBzaG93ZXJ8ZW58MHx8MHx8fDA%3D" },
      { name: "Taps and Shower Heads Catalogue 5", image: "https://images.unsplash.com/photo-1722603929416-dbe12306963e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fHRvcCUyMGhlYWQlMjBzaG93ZXJ8ZW58MHx8MHx8fDA%3D" },
      { name: "Taps and Shower Heads Catalogue 6", image: "https://images.unsplash.com/photo-1627565685654-f746be384c48?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fHRvcCUyMGhlYWQlMjBzaG93ZXJ8ZW58MHx8MHx8fDA%3D" },
      { name: "Taps and Shower Heads Catalogue 7", image: "https://images.unsplash.com/photo-1568564485646-8387cc48ed0e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzl8fHRvcCUyMGhlYWQlMjBzaG93ZXJ8ZW58MHx8MHx8fDA%3D" },
      { name: "Kitchen Sinks", image: "https://images.unsplash.com/photo-1609210884848-2d530cfb2a07?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2l0Y2hlbiUyMHNpbmt8ZW58MHx8MHx8fDA%3D" },
      { name: "Bathroom Cabinets", image: "https://images.unsplash.com/photo-1567767326925-e2047bf469d0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGtpdGNoZW4lMjBzaW5rfGVufDB8fDB8fHww" },
      { name: "Bathroom Cabinets Catalogue 2", image: "https://plus.unsplash.com/premium_photo-1680127401819-d9cac7c99dd3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fGtpdGNoZW4lMjBzaW5rfGVufDB8fDB8fHww" },
      { name: "Bathroom Cabinets Catalogue 3", image: "https://images.unsplash.com/photo-1613849925580-8ef3bc1cf219?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8QmF0aHJvb20lMjBDYWJpbmV0c3xlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Wall Cabinets and Mirrors", image: "https://plus.unsplash.com/premium_photo-1675616575244-54ab4547a929?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8QmF0aHJvb20lMjBDYWJpbmV0c3xlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Mirrors", image: "https://images.unsplash.com/photo-1560185127-6d2eb05d7088?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fEJhdGhyb29tJTIwQ2FiaW5ldHN8ZW58MHx8MHx8fDA%3D" },
      { name: "Bathroom Mirrors", image: "https://images.unsplash.com/photo-1706037154864-fa00824628e8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fEJhdGhyb29tJTIwQ2FiaW5ldHN8ZW58MHx8MHx8fDA%3D" },
      { name: "Bathroom Accessories", image: "https://plus.unsplash.com/premium_photo-1754318732887-9df04aafb740?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8QmF0aHJvb20lMjBhc3Nvcmllc3xlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Bathroom Accessories Catalogue 2", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&q=80" }
    ]
  },
  {
    id: 6,
    title: "Electrical & Electronics Accessories",
    description: "Wide range of electrical and electronic accessories for various applications.",
    icon: CogIcon,
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500&q=80",
    details: [
      "Electrical components",
      "Electronic accessories",
      "Cables and wiring",
      "Power solutions",
      "Smart home devices"
    ],
    subcategories: [
      { name: "Lighting 1", image: "https://plus.unsplash.com/premium_photo-1668005190411-1042cd38522e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bGlnaHQlMjBsYW1wc3xlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Lighting Catalogue 2", image: "https://plus.unsplash.com/premium_photo-1668009965634-1616bf49ecde?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bGlnaHQlMjBsYW1wc3xlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Lighting Catalogue 3", image: "https://images.unsplash.com/photo-1672583144829-4757df16aaca?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGxpZ2h0JTIwbGFtcHN8ZW58MHx8MHx8fDA%3D" },
      { name: "Led Lighting", image: "https://images.unsplash.com/photo-1546954181-cbc2e8dfbebe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHhzZWFyY2h8MjB8fGxpZ2h0JTIwbGFtcHN8ZW58MHx8MHx8fDA%3D" },
      { name: "Garden lights and electronics", image: "https://plus.unsplash.com/premium_photo-1664304869167-130629c66932?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Z2FyZGVuJTIwJTIwbGlnaHRzJTIwbGlnaHQlMjBsYW1wc3xlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Outdoor Decorative Lighting", image: "https://plus.unsplash.com/premium_photo-1677208511612-6bafc659d740?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGdhcmRlbiUyMCUyMGxpZ2h0cyUyMGxpZ2h0JTIwbGFtcHN8ZW58MHx8MHx8fDA%3D" },
      { name: "Night Light", image: "https://plus.unsplash.com/premium_photo-1664194583989-96c9fa85de8f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bmlnaHQlMjAlMjBsYW1wc3xlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Led Screens", image: "https://images.unsplash.com/photo-1582206127624-9207a2898d1b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGxlZCUyMHNjcmVlbnN8ZW58MHx8MHx8fDA%3D" },
      { name: "Small Household Appliances", image: "https://images.unsplash.com/photo-1740803292349-c7e53f7125b2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hbGwlMjBob3VzZWhvbGRzJTIwYXBwbGlhbmNlc3xlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Small Household Appliances Catalogue 2", image: "https://images.unsplash.com/photo-1727107463139-97f6911ad4a9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c21hbGwlMjBob3VzZWhvbGRzJTIwYXBwbGlhbmNlc3xlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Small Household Appliances Catalogue 3", image: "https://images.unsplash.com/photo-1574377250314-360968d9d54a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fHNtYWxsJTIwaG91c2Vob2xkcyUyMGFwcGxpYW5jZXN8ZW58MHx8MHx8fDA%3D" },
      { name: "Small Household Appliances Catalogue 4", image: "https://plus.unsplash.com/premium_photo-1753871380384-e1688beb9d37?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHNtYWxsJTIwaG91c2Vob2xkcyUyMGFwcGxpYW5jZXN8ZW58MHx8MHx8fDA%3D" },
      { name: "Meat Grinders", image: "https://images.unsplash.com/photo-1574781330855-d0db2706b3d0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZWxlY3RyaWMlMjBtZWF0JTIwZ3JpbmRlcnxlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Blenders", image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8a2l0Y2hlbiUyMGJsZW5kZXJ8ZW58MHx8MHx8fDA%3D" },
      { name: "Coffee Grinders", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZWxlY3RyaWMlMjBjb2ZmZWUlMjBncmluZGVyfGVufDB8fDB8fHww" },
      { name: "Electric Fans", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHhzZWFyY2h8MXx8dGFibGUlMjBlbGVjdHJpYyUyMGZhbnxlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Fans & Air Conditioning", image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZmFuJTIwYWlyJTIwY29uZGl0aW9uaW5nJTIwdW5pdHxlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Electric Fans 2", image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2VpbGluZyUyMGVsZWN0cmljJTIwZmFufGVufDB8fDB8fHww" },
      { name: "Wireless and USB Fans", image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cG9ydGFibGUlMjB1c2IlMjBmYW58ZW58MHx8MHx8fDA%3D" },
      { name: "Air Conditioners", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YWlyJTIwY29uZGl0aW9uZXIlMjB1bml0fGVufDB8fDB8fHww" },
      { name: "Humidifiers and Aromatizers", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aHVtaWRpZmllciUyMGFyb21hdGl6ZXJ8ZW58MHx8MHx8fDA%3D" },
      { name: "Humidifiers, Fans, Ozonators, Dehumidifiers", image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGVodW1pZGlmaWVyJTIwZGV2aWNlfGVufDB8fDB8fHww" },
      { name: "SMART Locks", image: "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGlnaXRhbCUyMHNtYXJ0JTIwZG9vciUyMGxvY2t8ZW58MHx8MHx8fDA%3D" },
      { name: "Electric Fireplaces", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZWxlY3RyaWMlMjBmaXJlcGxhY2UlMjBoZWF0ZXJ8ZW58MHx8MHx8fDA%3D" },
      { name: "Water Heaters", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZWxlY3RyaWMlMjB3YXRlciUyMGhlYXRlciUyMHRhbmt8ZW58MHx8MHx8fDA%3D" },
      { name: "Switches and Sockets", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZWxlY3RyaWNhbCUyMHN3aXRjaCUyMHNvY2tldHxlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Irons and Steamers", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZWxlY3RyaWMlMjBpcm9uJTIwc3RlYW1lcnxlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Power Banks", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cG9ydGFibGUlMjBwb3dlciUyMGJhbmslMjBjaGFyZ2VyfGVufDB8fDB8fHww" },
      { name: "Batteries", image: "https://images.unsplash.com/photo-1549497538-303791108f95?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmVjaGFyZ2VhYmxlJTIwYmF0dGVyaWVzfGVufDB8fDB8fHww" },
      { name: "3D Printers", image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8M2QlMjBwcmludGVyJTIwbWFjaGluZXxlbnwwfHwwfHx8MA%3D%3D" },
      { name: "3D Printers Catalogue 2", image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8M2QlMjBwcmludGluZyUyMHRlY2hub2xvZ3l8ZW58MHx8MHx8fDA%3D" }
    ]
  },
  {
    id: 7,
    title: "Medical & Health Care Equipment",
    description: "Professional medical and healthcare equipment for hospitals and clinics.",
    icon: HeartIcon,
    image: "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1lZGljYWx8ZW58MHx8MHx8fDA%3D",
    details: [
      "Medical instruments",
      "Hospital furniture",
      "Diagnostic equipment",
      "Patient care accessories",
      "Safety equipment"
    ],
    subcategories: [
      { name: "Dental Equipment", image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGVudGFsJTIwZXF1aXBtZW50fGVufDB8fDB8fHww" },
      { name: "Children's Dental Equipment", image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2hpbGRyZW4lMjBkZW50YWwlMjBlcXVpcG1lbnR8ZW58MHx8MHx8fDA%3D" },
      { name: "Dental Equipment Catalogue 2", image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGVudGFsJTIwY2xpbmljfGVufDB8fDB8fHww" }
    ]
  },
  {
    id: 8,
    title: "Industrial & Building Materials",
    description: "High-quality industrial and building materials for construction projects.",
    icon: BuildingStorefrontIcon,
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=500&q=80",
    details: [
      "Construction materials",
      "Industrial supplies",
      "Building hardware",
      "Safety equipment",
      "Tools and machinery"
    ],
    subcategories: [
      { name: "Fire Place", image: "https://images.unsplash.com/photo-1698933787104-3f91cf25909c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZmlyZSUyMHBsYWNlfGVufDB8fDB8fHww" },
      { name: "Furniture Panels", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZnVybml0dXJlfGVufDB8fDB8fHww" },
      { name: "Baskets For Kitchen Cabinets", image: "https://plus.unsplash.com/premium_photo-1678375722686-c7ea507c3003?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YmFza2V0JTIwZm9yJTIwa2l0Y2hlbnxlbnwwfHwwfHx8MA%3D%3D" }
    ]
  },
  {
    id: 9,
    title: "Industrial Machinery & Other Machinery",
    description: "Advanced industrial machinery and equipment for manufacturing needs.",
    icon: CogIcon,
    image: "https://plus.unsplash.com/premium_photo-1682144944581-7ed4b3e8ea93?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW5kdXN0cmlhbCUyMG1hY2hpbmV8ZW58MHx8MHx8fDA%3D",
    details: [
      "Manufacturing equipment",
      "Processing machinery",
      "Automation systems",
      "Quality control instruments",
      "Maintenance tools"
    ],
    subcategories: [
      { name: "Mini Excavators and Forklifts", image: "https://images.unsplash.com/photo-1598618529247-5bbdb2399a46?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8TWluaSUyMEV4Y2F2YXRvcnMlMjBhbmQlMjBGb3JrbGlmdHN8ZW58MHx8MHx8fDA%3D" },
      { name: "Excavators and Loaders", image: "https://images.unsplash.com/photo-1725303585521-020e576e6685?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8TWluaSUyMEV4Y2F2YXRvcnMlMjBhbmQlMjBsb2RhZXJ8ZW58MHx8MHx8fDA%3D" },
      { name: "Forklifts", image: "https://images.unsplash.com/photo-1653924323287-127daf6e6937?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fE1pbmklMjBFeGNhdmF0b3JzJTIwYW5kJTIwbG9kYWVyfGVufDB8fDB8fHww" }
    ]
  },
  {
    id: 10,
    title: "Agriculture & Equipment",
    description: "Modern agricultural equipment and supplies for farming operations.",
    icon: SunIcon,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=500&q=80",
    details: [
      "Farming equipment",
      "Irrigation systems",
      "Agricultural tools",
      "Fertilizers and seeds",
      "Livestock supplies"
    ],
    subcategories: [
      { name: "Tractors and Drones", image: "https://plus.unsplash.com/premium_photo-1663040661155-90f7be09513d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VHJhY3RvcnMlMjBhbmQlMjBEcm9uZXN8ZW58MHx8MHx8fDA%3D" },
      { name: "Harvesters", image: "https://images.unsplash.com/photo-1689150396762-65ed008390cf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFydmVzdGVyfGVufDB8fDB8fHww" },
      { name: "Harvesters Catalogue 2", image: "https://images.unsplash.com/photo-1614977645968-6db1d7798ac7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGhhcnZlc3RlcnxlbnwwfHwwfHx8MA%3D%3D" }
    ]
  },
  {
    id: 11,
    title: "Tourist Accessories and Tents",
    description: "Complete range of tourist accessories and camping equipment.",
    icon: TruckIcon,
    image: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=500&q=80",
    details: [
      "Camping tents",
      "Outdoor gear",
      "Travel accessories",
      "Hiking equipment",
      "Portable furniture"
    ],
    subcategories: [
      { name: "Tents", image: "https://images.unsplash.com/photo-1548182397-261253f88d4a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VG91cmlzdCUyMEFjY2Vzc29yaWVzJTIwYW5kJTIwVGVudHMufGVufDB8fDB8fHww" }
    ]
  },
  {
    id: 12,
    title: "Health & Beauty",
    description: "Premium health and beauty products for personal care.",
    icon: SparklesIcon,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&q=80",
    details: [
      "Skincare products",
      "Beauty accessories",
      "Health supplements",
      "Personal care items",
      "Wellness products"
    ],
    subcategories: [
      { name: "Various Accessories", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dmFyaW91cyUyMGFjY2Vzc29yaWVzfGVufDB8fDB8fHww" },
      { name: "Accessories and Warming Devices", image: "https://plus.unsplash.com/premium_photo-1683140737975-762028aff484?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fFdhcm1pbmclMjBEZXZpY2VzfGVufDB8fDB8fHww" },
      { name: "Massagers", image: "https://plus.unsplash.com/premium_photo-1661576924581-a2a6c614f53b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDV8fG1hc3NhZ2VyfGVufDB8fDB8fHww" }
    ]
  },
  {
    id: 13,
    title: "Kids Toys & Adults Use & Baby Accessories",
    description: "Fun and educational toys for kids, adult entertainment, and baby care products.",
    icon: GiftIcon,
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=500&q=80",
    details: [
      "Educational toys",
      "Baby care products",
      "Adult games and entertainment",
      "Safety accessories",
      "Developmental toys"
    ],
    subcategories: [
      { name: "Travel Bottles", image: "https://images.unsplash.com/photo-1596629095282-0c899c48b6b2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dHJhdmVsJTIwYm90dGxlfGVufDB8fDB8fHww" },
      { name: "Travel Bottles Catalogue 2", image: "https://plus.unsplash.com/premium_photo-1664527307281-faf42c09ac8f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzd8fHRyYXZlbCUyMGJvdHRsZXxlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Travel Bottles Catalogue 3", image: "https://plus.unsplash.com/premium_photo-1705969351341-f34f843d7a32?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDl8fHRyYXZlbCUyMGJvdHRsZXxlbnwwfHwwfHx8MA%3D%3D" }
    ]
  },
  {
    id: 14,
    title: "Pets And Animals Accessories",
    description: "Complete range of pet accessories and animal care products.",
    icon: HeartIcon,
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=500&q=80",
    details: [
      "Pet food and treats",
      "Pet toys and accessories",
      "Animal care products",
      "Pet furniture",
      "Grooming supplies"
    ],
    subcategories: [
      { name: "Grooming Accessories", image: "https://images.unsplash.com/photo-1727510190155-51abda425a82?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fFBldCUyMEdyb29taW5nJTIwQWNjZXNzb3JpZXN8ZW58MHx8MHx8fDA%3D" },
      { name: "Pet Sofas", image: "https://images.unsplash.com/photo-1726865455835-65a3832daa21?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzJ8fFBldCUyMFNvZmElMjB0eXBlfGVufDB8fDB8fHww" },
      { name: "Pet Beds", image: "https://images.unsplash.com/photo-1619332711422-0559850ccc32?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTEyfHxQZXQlMjBTb2ZhJTIwdHlwZXxlbnwwfHwwfHx8MA%3D%3D" }
    ]
  },
  {
    id: 15,
    title: "Detergents, Cleaning, Packings, Carrier Bags & Shopping Bags",
    description: "Comprehensive cleaning supplies and packaging solutions.",
    icon: ShoppingBagIcon,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80",
    details: [
      "Cleaning detergents",
      "Packaging materials",
      "Eco-friendly bags",
      "Industrial cleaning supplies",
      "Custom packaging solutions"
    ],
    subcategories: [
      { name: "Cleaning Tools, Packing and cosmetic accessories", image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2xlYW5pbmclMjB0b29sc3xlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Cleaning Products", image: "https://images.unsplash.com/photo-1585421514738-01798e348b17?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2xlYW5pbmclMjBwcm9kdWN0c3xlbnwwfHwwfHx8MA%3D%3D" },
      { name: "Cleaning Products Catalogue 2", image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2xlYW5pbmclMjBwcm9kdWN0c3xlbnwwfHwwfHx8MA%3D%3D" }
    ]
  },
  {
    id: 16,
    title: "Furniture and Decoration For Hotels and Villas",
    description: "Luxury furniture and decorative items for hotels and villas.",
    icon: BuildingOfficeIcon,
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=500&q=80",
    details: [
      "Luxury hotel furniture",
      "Villa decorations",
      "Custom interior design",
      "Premium textiles",
      "Artistic installations"
    ]
  },
  {
    id: 17,
    title: "Commercial Buildings, Stadiums Shopping Centres, Factories, Warehouses & Airports",
    description: "Large-scale solutions for commercial and industrial facilities.",
    icon: BuildingStorefrontIcon,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&q=80",
    details: [
      "Commercial furniture",
      "Industrial equipment",
      "Stadium seating",
      "Warehouse solutions",
      "Airport facilities"
    ]
  }
]

export default function Home() {
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null)

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage('')
    setSubmitStatus(null)

    const formData = new FormData(e.currentTarget)
    
    // Validate required fields
    const firstName = formData.get('firstName') as string
    const lastName = formData.get('lastName') as string
    const email = formData.get('email') as string
    const subject = formData.get('subject') as string
    const message = formData.get('message') as string

    if (!firstName || !lastName || !email || !subject || !message) {
      setSubmitStatus('error')
      setSubmitMessage('Please fill in all required fields.')
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch('https://submit-form.com/I6qqc9ajh', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          company: formData.get('company') || '',
          subject,
          message,
          submittedAt: new Date().toISOString()
        })
      })

      if (response.ok) {
        setSubmitStatus('success')
        setSubmitMessage('Message sent successfully! We will get back to you soon.')
        
        // Reset form after success
        setTimeout(() => {
          const form = e.currentTarget
          if (form) {
            form.reset()
          }
        }, 1000)
      } else {
        throw new Error('Failed to submit form')
      }
    } catch (error) {
      setSubmitStatus('error')
      setSubmitMessage('Failed to send message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handlePreloaderComplete = () => {
    setIsLoading(false)
  }

  if (isLoading) {
    return <Preloader onComplete={handlePreloaderComplete} />
  }

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="bg-transparent backdrop-blur-xl shadow-2xl sticky top-0 z-40 border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">U</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gradient">UMH Trading</h1>
                <p className="text-sm text-gray-600">Wholesale Solutions</p>
              </div>
            </motion.div>
            
            {/* Desktop Navigation */}
             <motion.nav 
               initial={{ opacity: 0, x: 50 }}
               animate={{ opacity: 1, x: 0 }}
               className="hidden md:flex space-x-8"
             >
               <motion.a 
                 href="#services" 
                 className="relative text-gray-700 hover:text-primary-600 transition-all duration-300 font-medium py-2 px-4 rounded-lg group"
                 whileHover={{ y: -2 }}
                 transition={{ type: "spring", stiffness: 300 }}
               >
                 Services
                 <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-red-500 group-hover:w-full group-hover:left-0 transition-all duration-300 rounded-full"></span>
               </motion.a>
               <motion.a 
                 href="#about" 
                 className="relative text-gray-700 hover:text-primary-600 transition-all duration-300 font-medium py-2 px-4 rounded-lg group"
                 whileHover={{ y: -2 }}
                 transition={{ type: "spring", stiffness: 300 }}
               >
                 About
                 <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full group-hover:left-0 transition-all duration-300 rounded-full"></span>
               </motion.a>
               <motion.a 
                 href="#contact" 
                 className="relative text-gray-700 hover:text-primary-600 transition-all duration-300 font-medium py-2 px-4 rounded-lg group"
                 whileHover={{ y: -2 }}
                 transition={{ type: "spring", stiffness: 300 }}
               >
                 Contact
                 <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-green-500 to-teal-500 group-hover:w-full group-hover:left-0 transition-all duration-300 rounded-full"></span>
               </motion.a>
             </motion.nav>
            
            {/* Mobile Menu Button */}
             <motion.button
               initial={{ opacity: 0, x: 50 }}
               animate={{ opacity: 1, x: 0 }}
               className="md:hidden p-2 rounded-lg hover:bg-primary-50 hover:shadow-md transition-all duration-300 border border-transparent hover:border-primary-200"
               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
             >
              {isMobileMenuOpen ? (
                 <XMarkIcon className="w-6 h-6 text-primary-600" />
               ) : (
                 <Bars3Icon className="w-6 h-6 text-primary-600" />
               )}
            </motion.button>
          </div>
          
          {/* Mobile Navigation Dropdown */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden mt-4 py-4 border-t border-white/20 bg-white/10 backdrop-blur-xl rounded-b-xl shadow-2xl"
              >
                <nav className="flex flex-col space-y-4">
                  <motion.a 
                     href="#services" 
                     className="relative text-gray-700 hover:text-primary-600 transition-all duration-300 font-medium py-3 px-4 rounded-lg hover:bg-gradient-to-r hover:from-primary-50 hover:to-red-50 border-l-4 border-transparent hover:border-primary-500 group"
                     onClick={() => setIsMobileMenuOpen(false)}
                     whileHover={{ x: 8, scale: 1.02 }}
                     transition={{ type: "spring", stiffness: 300 }}
                   >
                     Services
                     <span className="absolute bottom-1 left-4 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-red-500 group-hover:w-16 transition-all duration-300 rounded-full"></span>
                   </motion.a>
                   <motion.a 
                     href="#about" 
                     className="relative text-gray-700 hover:text-primary-600 transition-all duration-300 font-medium py-3 px-4 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 border-l-4 border-transparent hover:border-blue-500 group"
                     onClick={() => setIsMobileMenuOpen(false)}
                     whileHover={{ x: 8, scale: 1.02 }}
                     transition={{ type: "spring", stiffness: 300 }}
                   >
                     About
                     <span className="absolute bottom-1 left-4 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-16 transition-all duration-300 rounded-full"></span>
                   </motion.a>
                   <motion.a 
                     href="#contact" 
                     className="relative text-gray-700 hover:text-primary-600 transition-all duration-300 font-medium py-3 px-4 rounded-lg hover:bg-gradient-to-r hover:from-green-50 hover:to-teal-50 border-l-4 border-transparent hover:border-green-500 group"
                     onClick={() => setIsMobileMenuOpen(false)}
                     whileHover={{ x: 8, scale: 1.02 }}
                     transition={{ type: "spring", stiffness: 300 }}
                   >
                     Contact
                     <span className="absolute bottom-1 left-4 w-0 h-0.5 bg-gradient-to-r from-green-500 to-teal-500 group-hover:w-16 transition-all duration-300 rounded-full"></span>
                   </motion.a>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 min-h-screen flex items-center overflow-hidden">
        {/* Indonesian Flag CSS Background */}
        <div className="absolute inset-0 z-0">
          {/* Red top half */}
          <div className="absolute top-0 left-0 w-full h-1/2 bg-red-600"></div>
          {/* White bottom half */}
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-white"></div>
          {/* Overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-black/40"></div>
        </div>
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6 floating-animation drop-shadow-2xl">
              Welcome to UMH Trading
            </h2>
            <p className="text-xl md:text-2xl text-white mb-4 max-w-3xl mx-auto drop-shadow-lg">
              Your trusted partner for comprehensive wholesale solutions across multiple industries
            </p>
            <p className="text-lg text-gray-200 mb-8 max-w-4xl mx-auto font-medium drop-shadow-lg">
              Worldwide one of the biggest wholesaler in mixed range of product partnership with branches in UK, USA, China, Dubai, Saudi Arabia, Europe, Indonesia, Vietnam
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary-600 hover:bg-primary-700 text-white font-bold text-lg px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl border-2 border-white/20"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Our Services
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="relative py-20 px-4">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80" 
            alt="Warehouse Services Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-white/90"></div>
        </div>
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              Our Services
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive wholesale solutions tailored to meet your business needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {services.map((service, index) => {
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="service-card p-6"
                  onClick={() => setSelectedService(service)}
                >
                  <div className="relative w-full h-48 mb-4 rounded-xl overflow-hidden">
                    <Image 
                      src={service.image} 
                      alt={service.title}
                      width={500}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3 text-center">
                    {service.title}
                  </h4>
                  <p className="text-gray-600 text-sm text-center leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-4 text-center">
                    <span className="text-primary-600 text-sm font-medium hover:text-primary-700 cursor-pointer">
                      Learn More →
                    </span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Global Presence Section */}
      <section className="relative py-20 px-4">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80" 
            alt="Global Network Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/80 via-primary-800/70 to-primary-900/80"></div>
        </div>
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-2xl">
               Global Presence
             </h3>
             <p className="text-xl text-gray-200 mb-12 max-w-4xl mx-auto drop-shadow-lg">
               Worldwide one of the biggest wholesaler in mixed range of product partnership with branches across continents
             </p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 mb-12">
            {[
              { country: 'UK', flag: '🇬🇧' },
              { country: 'USA', flag: '🇺🇸' },
              { country: 'China', flag: '🇨🇳' },
              { country: 'Dubai', flag: '🇦🇪' },
              { country: 'Saudi Arabia', flag: '🇸🇦' },
              { country: 'Europe', flag: '🇪🇺' },
              { country: 'Indonesia', flag: '🇮🇩' },
              { country: 'Vietnam', flag: '🇻🇳' }
            ].map((location, index) => (
              <motion.div
                key={location.country}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center card-hover"
              >
                <div className="text-4xl mb-3">{location.flag}</div>
                <h4 className="font-semibold text-gray-900 text-sm">{location.country}</h4>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl max-w-4xl mx-auto border border-white/20">
              <img 
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80" 
                alt="Indonesia Landscape - Global Trading Hub" 
                className="w-full h-64 object-cover rounded-xl mb-6"
              />
              <p className="text-lg text-gray-700 leading-relaxed">
                 From the bustling markets of Indonesia to the commercial centers of Dubai, our global network 
                 ensures reliable supply chains and competitive pricing for businesses worldwide.
               </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-4xl font-bold text-gradient mb-6">
                About UMH Trading
              </h3>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                UMH Trading is your comprehensive wholesale partner, offering an extensive range of products 
                across multiple industries. From furniture and home accessories to industrial equipment and 
                healthcare supplies, we provide quality solutions for businesses of all sizes.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                With years of experience in wholesale distribution, we understand the unique needs of our 
                clients and strive to deliver exceptional service, competitive pricing, and reliable supply chains.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">17+</div>
                  <div className="text-gray-600">Service Categories</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">1000+</div>
                  <div className="text-gray-600">Products</div>
                </div>
              </div>
            </motion.div>

            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl p-8 floating-animation">
                <img 
                  src="https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=600&q=80" 
                  alt="Indonesia Business Landscape - UMH Trading Global Operations" 
                  className="rounded-xl shadow-2xl w-full h-80 object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section 
  id="contact" 
  className="py-20 px-4 relative overflow-hidden"
  style={{
    backgroundImage: 'url("https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&auto=format&fit=crop&q=80&ixlib=rb-4.1.0")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed'
  }}
>
  {/* Lighter overlay for better visibility */}
  <div className="absolute inset-0 bg-black/50"></div>
  
  {/* Content with relative positioning */}
        <div className="container mx-auto">
          <div className="text-center mb-16">
      <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg">Get In Touch</h3>
      <p className="text-xl text-white/90 mb-12 max-w-3xl mx-auto drop-shadow-md">Ready to partner with us? Send us a message for wholesale inquiries and business opportunities.</p>
    </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border-2 border-white/50 ring-2 ring-primary-500/20 transform hover:scale-105 transition-all duration-300"
            >
              <h4 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h4>
              
              {/* Success/Error Message */}
              {submitMessage && (
                <div className={`p-4 rounded-lg mb-6 ${
                  submitStatus === 'success' 
                    ? 'bg-green-50 border border-green-200 text-green-800' 
                    : 'bg-red-50 border border-red-200 text-red-800'
                }`}>
                  <div className="flex items-center">
                    {submitStatus === 'success' ? (
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    )}
                    {submitMessage}
                  </div>
                </div>
              )}
              
              <form className="space-y-6" onSubmit={handleFormSubmit}>
                 <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                      placeholder="Your last name"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                    placeholder="Your company name"
                  />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  >
                    <option value="">Select a subject</option>
                    <option value="wholesale-inquiry">Wholesale Inquiry</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="product-info">Product Information</option>
                    <option value="support">Customer Support</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-vertical"
                    placeholder="Tell us about your requirements, quantity needed, or any questions you have..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full font-semibold py-4 px-6 rounded-lg transition-all duration-300 transform hover:shadow-lg ${
                    isSubmitting 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-primary-600 hover:bg-primary-700 hover:scale-105'
                  } text-white`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </div>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <motion.div className="space-y-8"
            >
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border-2 border-white/50 ring-2 ring-primary-500/20 transform hover:scale-105 transition-all duration-300">
                <h4 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h4>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                       <EnvelopeIcon className="w-6 h-6 text-primary-600" />
                     </div>
                    <div>
                      <h5 className="font-semibold text-gray-800 mb-1">Email Us</h5>
                      <a href="mailto:umarhayatgeneraltradingllc@gmail.com" className="text-primary-600 hover:text-primary-700 transition-colors cursor-pointer">umarhayatgeneraltradingllc@gmail.com</a>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                       <PhoneIcon className="w-6 h-6 text-primary-600" />
                     </div>
                    <div>
                      <h5 className="font-semibold text-gray-800 mb-1">Call Us</h5>
                      <a href="tel:+6282221765831" className="text-primary-600 hover:text-primary-700 transition-colors cursor-pointer">+62 822-2176-5831</a>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                       <MapPinIcon className="w-6 h-6 text-primary-600" />
                     </div>
                    <div>
                      <h5 className="font-semibold text-gray-800 mb-1">Indonesia Headquarters</h5>
                      <p className="text-gray-600">PT UMAR HAYAT TRADING</p>
                      <p className="text-gray-600">Alamat: JALAN SUWETA, UBUD</p>
                      <p className="text-gray-600">KEC: UBUD, KABUPATEN GIANYAR</p>
                      <p className="text-gray-600">BALI, 80571, Indonesia</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-primary-600">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H4.5m2.25 0v3m0 0v.375c0 .621-.504 1.125-1.125 1.125H4.5m2.25 0H3.375c-.621 0-1.125-.504-1.125-1.125V8.25m0 0V7.875c0-.621.504-1.125 1.125-1.125H4.5M6 18.75v.75A.75.75 0 0 1 5.25 20.25H3.375c-.621 0-1.125-.504-1.125-1.125v-1.5c0-.621.504-1.125 1.125-1.125H5.25A.75.75 0 0 1 6 18V18.75Z" />
                      </svg>
                    </div>
                    <div>
                       <h5 className="font-semibold text-gray-800 mb-1">Banking Details</h5>
                       <p className="text-gray-600 font-medium">Danamon Bank</p>
                       <p className="text-gray-600 text-sm">Branch: Diponegoro</p>
                       <div className="flex items-center gap-2">
                         <p className="text-gray-600 text-sm">Swift Code: BDINIDJA</p>
                         <button 
                           onClick={() => navigator.clipboard.writeText('BDINIDJA')}
                           className="text-primary-600 hover:text-primary-700 transition-colors p-1 rounded hover:bg-primary-50"
                           title="Copy Swift Code"
                         >
                           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                             <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
                           </svg>
                         </button>
                       </div>
                       <div className="mt-3 space-y-1">
                         <div className="flex items-center justify-between">
                           <p className="text-gray-600 text-sm"><span className="font-medium">IDR:</span> 3698220971</p>
                           <button 
                             onClick={() => navigator.clipboard.writeText('3698220971')}
                             className="text-primary-600 hover:text-primary-700 transition-colors p-1 rounded hover:bg-primary-50"
                             title="Copy IDR Account"
                           >
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                               <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
                             </svg>
                           </button>
                         </div>
                         <div className="flex items-center justify-between">
                           <p className="text-gray-600 text-sm"><span className="font-medium">GBP:</span> 3698222316</p>
                           <button 
                             onClick={() => navigator.clipboard.writeText('3698222316')}
                             className="text-primary-600 hover:text-primary-700 transition-colors p-1 rounded hover:bg-primary-50"
                             title="Copy GBP Account"
                           >
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                               <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
                             </svg>
                           </button>
                         </div>
                         <div className="flex items-center justify-between">
                           <p className="text-gray-600 text-sm"><span className="font-medium">USD:</span> 3698221490</p>
                           <button 
                             onClick={() => navigator.clipboard.writeText('3698221490')}
                             className="text-primary-600 hover:text-primary-700 transition-colors p-1 rounded hover:bg-primary-50"
                             title="Copy USD Account"
                           >
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                               <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
                             </svg>
                           </button>
                         </div>
                         <div className="flex items-center justify-between">
                           <p className="text-gray-600 text-sm"><span className="font-medium">EUR:</span> 3698221649</p>
                           <button 
                             onClick={() => navigator.clipboard.writeText('3698221649')}
                             className="text-primary-600 hover:text-primary-700 transition-colors p-1 rounded hover:bg-primary-50"
                             title="Copy EUR Account"
                           >
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                               <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
                             </svg>
                           </button>
                         </div>
                       </div>
                     </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl shadow-xl p-8 text-white">
                <h4 className="text-xl font-bold mb-4">Business Hours</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Monday - Friday:</span>
                    <span>10:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday:</span>
                    <span>Closed</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday:</span>
                    <span>Closed</span>
                  </div>
                </div>
                <p className="text-primary-100 text-sm mt-4">
                  * Times shown in GMT. We serve clients across all time zones.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">U</span>
            </div>
            <span className="text-2xl font-bold">UMH Trading</span>
          </div>
          <p className="text-gray-400 mb-6">
            Your trusted wholesale partner for comprehensive business solutions
          </p>
          <div className="border-t border-gray-800 pt-6">
            <p className="text-gray-500">
              © 2024 UMH Trading. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Service Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img 
                  src={selectedService.image} 
                  alt={selectedService.title}
                  className="w-full h-64 object-cover rounded-t-2xl"
                />
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 transition-all"
                >
                  <XMarkIcon className="w-6 h-6 text-gray-700" />
                </button>
              </div>
              <div className="p-8">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center mr-4">
                    <selectedService.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">
                    {selectedService.title}
                  </h4>
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {selectedService.description}
                </p>
                
                {/* Show subcategories for Furniture & Bedding */}
                {selectedService.subcategories ? (
                  <div>
                    <h5 className="text-lg font-semibold text-gray-900 mb-4">
                      Product Categories:
                    </h5>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6 max-h-96 overflow-y-auto">
                      {selectedService.subcategories.map((subcategory, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.05 }}
                          className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors cursor-pointer"
                        >
                          <div className="relative w-full aspect-[4/3] mb-3 rounded-lg overflow-hidden bg-gray-50 shadow-sm border border-gray-200">
                            <Image
                              src={subcategory.image}
                              alt={subcategory.name}
                              fill
                              className="object-cover object-center transition-all duration-300 hover:scale-105 hover:brightness-110"
                              unoptimized
                              sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                              priority={index < 6}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                          </div>
                          <h6 className="text-sm font-medium text-gray-800 text-center">
                            {subcategory.name}
                          </h6>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <h5 className="text-lg font-semibold text-gray-900 mb-4">
                      What We Offer:
                    </h5>
                    <ul className="space-y-2 mb-6">
                      {selectedService.details.map((detail, index) => (
                        <li key={index} className="flex items-center text-gray-700">
                          <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <div className="flex gap-4">
                  <button className="btn-primary flex-1">
                    Get Quote
                  </button>
                  <button 
                    className="btn-secondary flex-1"
                    onClick={() => {
                      setSelectedService(null);
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Contact
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}      </AnimatePresence>      
      {/* Elegant Black Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-32 right-6 z-50 bg-black hover:bg-gray-800 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 group border border-gray-600"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0.8 }}
        animate={{ opacity: 1 }}
      >
        <svg 
          className="w-6 h-6 transform group-hover:-translate-y-1 transition-transform duration-300" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2.5} 
            d="M5 10l7-7m0 0l7 7m-7-7v18" 
          />
        </svg>
        <div className="absolute -inset-1 bg-gradient-to-r from-gray-600 to-gray-400 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
      </motion.button>

      {/* WhatsApp Floating Button */}
      <motion.a
        href="https://wa.me/6282221765831"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
      >
        <svg
          className="w-8 h-8"
          fill="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.893 3.085"/>
        </svg>
        <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
          !
        </div>
      </motion.a>
    </div>
  )
}