import React, { useState } from 'react';
import { Wine, GlassWater, Sparkles, Heart,Star, ChevronLeft, ChevronRight } from 'lucide-react'; 
// import Testimonials from './Testimonials';
// Data for Section 1: The Category Cards (with Hover Overlays)
const categories = [
  {
    id: 1,
    title: "RED WINE",
    subtitle: "Red Wine Collections",
    image: "/wineImg1.jpg", 
    icon: <Wine className="w-8 h-8 mb-2 text-[#C8A165]" />, 
  },
  {
    id: 2,
    title: "WHITE WINE",
    subtitle: "White Wine Collections",
    image: "/WhiteWine1.jpg", 
    icon: <Wine className="w-8 h-8 mb-2 text-[#C8A165] rotate-45" />,
  },
  {
    id: 3,
    title: "VODKA",
    subtitle: "Vodka Collections",
    image: "/vodkawine.jpg", 
    icon: <GlassWater className="w-8 h-8 mb-2 text-[#C8A165]" />,
  },
  {
    id: 4,
    title: "SOFTDRINKS",
    subtitle: "Softdrinks Collections",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80", 
    icon: <Sparkles className="w-8 h-8 mb-2 text-[#C8A165]" />,
  },
];

// Data for Section 2: Featured Products (6-Column Grid Layout matching the image)
const featuredProducts = [
  {
    id: 1,
    name: "Martimellis",
    price: "₦25,000",
    image: "/whitewine2.jpg"
  },
  {
    id: 2,
    name: "Isolabella della Croce",
    price: "₦28,000",
    image: "/wineImg7.jpg"
  },
  {
    id: 3,
    name: "Grey Goose Vodka",
    price: "₦32,000",
    image: "/Vodka2.jpg"
  },
  {
    id: 4,
    name: "Caracter",
    price: "₦57,000",
    image: "/redwine.jpg"
  },
  {
    id: 5,
    name: "Coco-Cola",
    price: "₦700",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 6,
    name: "Maltina Classic",
    price: "₦600",
    image: "/softdrinks.jpg"
  }
];

export default function Shop() {
  const [favorites, setFavorites] = useState({});

  const toggleFavorite = (id) => {
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div id="Shop" className="scroll-mt-20 bg-[#1C1C1C] font-body text-white">
      <section className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 w-full">
          
          <div className="text-center mb-12">
            <p className="uppercase tracking-[0.3em] text-red-400 text-xs sm:text-sm mb-3 font-medium">
              Curated Selections
            </p>
            <h2 className="text-2xl md:text-3xl font-serif tracking-widest uppercase">
              Shop Our Collections
            </h2>
            <div className="h-[1px] w-16 bg-[red]/40 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((item) => (
              <div 
                key={item.id} 
                className="group relative h-[420px] w-full rounded-sm overflow-hidden border border-zinc-800/40 bg-[#242424] cursor-pointer"
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-4 text-center backdrop-blur-sm">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                    {item.icon}
                  </div>
                  <h3 className="text-base tracking-[0.2em] font-medium text-red-400 mt-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100 uppercase">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light mt-1 tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-150">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
      <section className="py-16 lg:py-5 px-4 sm:px-6 lg:px-8 border-t border-zinc-800/30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 w-full">
          
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-serif tracking-widest uppercase text-white">
              Featured Products
            </h2>
            <div className="h-[1px] w-16 bg-[red]/40 mx-auto mt-4"></div>
          </div>

          {/* Responsive Layout Grid: 1 col mobile, 2 sm tablets, 3 md, 6 large desktop screens */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredProducts.map((product) => (
              <div 
                key={product.id} 
                className="relative bg-[#222222] border border-zinc-800/40 p-3 rounded-sm flex flex-col justify-between group text-center transition-all duration-300 hover:border-zinc-700"
              >
                {/* Favorite Heart Trigger Icon */}
                <button 
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 right-4 z-20 text-zinc-400 hover:text-red-400 transition-colors"
                >
                  <Heart 
                    className={`w-4 h-4 transition-all ${favorites[product.id] ? 'fill-red-400 text-red-400 scale-110' : 'text-zinc-400'}`} 
                  />
                </button>

                {/* Product Image Frame */}
                <div className="h-44 w-full overflow-hidden rounded-sm bg-[#1A1A1A] mb-4 flex items-center justify-center">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="max-h-full max-w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Info Text Area */}
                <div className="mb-4 flex-grow flex flex-col justify-end">
                  <h3 className="text-xs font-medium text-zinc-200 tracking-wide line-clamp-2 min-h-[2rem] px-1">
                    {product.name}
                  </h3>
                  <p className="text-xs font-semibold text-red-400 mt-2 tracking-wider">
                    {product.price}
                  </p>
                </div>

                {/* Standard Permanent Add to Cart Button */}
                <button className="w-full bg-black border border-zinc-800 text-[10px] tracking-widest uppercase py-2 text-zinc-300 hover:bg-[#fff] hover:text-black hover:border-[#fff] transition-all duration-300 rounded-xs">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>
 {/* <Testimonials /> */}
    </div>
  );
}