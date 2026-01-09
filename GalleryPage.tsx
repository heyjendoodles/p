import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const galleryItems = [
  {
    id: 1,
    title: "Abstract Pastel Dreams",
    description: "A vibrant exploration of soft hues and flowing forms",
    category: "Abstract",
    img: "https://images.unsplash.com/photo-1713046184524-e8338098102e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHBhc3RlbCUyMGFydHxlbnwxfHx8fDE3Njc5NjAzNjB8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 2,
    title: "Colorful Textures",
    description: "Rich textures and bold strokes create a dynamic composition",
    category: "Contemporary",
    img: "https://images.unsplash.com/photo-1667980898743-fcfe470b7d2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHBhaW50aW5nJTIwdGV4dHVyZXxlbnwxfHx8fDE3Njc5Nzc5MzF8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 3,
    title: "Watercolor Serenity",
    description: "Gentle watercolors blend to create a peaceful atmosphere",
    category: "Watercolor",
    img: "https://images.unsplash.com/photo-1734548775981-a1add95a5a81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3YXRlcmNvbG9yJTIwYXJ0fGVufDF8fHx8MTc2Nzk3NzkzMXww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 4,
    title: "Creative Expressions",
    description: "An experimental piece pushing the boundaries of form",
    category: "Experimental",
    img: "https://images.unsplash.com/photo-1720293315623-24354129a174?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGFydHdvcmslMjBkZXNpZ258ZW58MXx8fHwxNzY3OTM3OTEwfDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 5,
    title: "Pattern Play",
    description: "Intricate patterns dance across the canvas",
    category: "Abstract",
    img: "https://images.unsplash.com/photo-1659344570853-0055967e0c78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3RpYyUyMHBhdHRlcm4lMjBjb2xvcnN8ZW58MXx8fHwxNzY3OTc3OTMyfDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 6,
    title: "Gallery Space",
    description: "Contemporary art in a modern gallery setting",
    category: "Contemporary",
    img: "https://images.unsplash.com/photo-1647792845543-a8032c59cbdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBhcnQlMjBnYWxsZXJ5fGVufDF8fHx8MTc2Nzk0NTExOHww&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

const categories = ["All", "Abstract", "Contemporary", "Watercolor", "Experimental"];

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  const filteredItems = selectedCategory === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);
  
  return (
    <div className="min-h-[calc(100vh-5rem)] py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-medium mb-4">Gallery</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Explore my collection of artworks. Hover over each piece to see details.
          </p>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-full transition-all ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-card border border-border hover:bg-muted'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        
        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square rounded-3xl overflow-hidden cursor-pointer transform transition-all hover:scale-105 hover:shadow-2xl"
            >
              <ImageWithFallback
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="mb-2">
                    <span className="inline-block px-3 py-1 bg-primary/20 backdrop-blur-sm text-white text-sm rounded-full">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-white text-2xl font-medium mb-2">{item.title}</h3>
                  <p className="text-white/80 text-sm">{item.description}</p>
                </div>
              </div>
              
              {/* Border glow effect */}
              <div className="absolute inset-0 rounded-3xl ring-2 ring-primary/0 group-hover:ring-primary/50 transition-all duration-300"></div>
            </div>
          ))}
        </div>
        
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-lg text-muted-foreground">No artworks found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
