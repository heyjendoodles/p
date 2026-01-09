import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HomePage() {
  return (
    <div className="min-h-[calc(100vh-5rem)]">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/30 rounded-full">
                <Sparkles className="w-4 h-4 text-secondary-foreground" />
                <span className="text-sm">Welcome to my creative space</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-medium leading-tight">
                Transforming Ideas Into
                <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  Beautiful Art
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground">
                Explore a collection of vibrant, contemporary artworks that blend creativity with emotion. 
                Each piece tells a unique story waiting to be discovered.
              </p>
              
              <div className="flex gap-4">
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full hover:shadow-lg hover:scale-105 transition-all"
                >
                  View Gallery
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-card border-2 border-primary/20 text-foreground rounded-full hover:bg-muted transition-all"
                >
                  About Me
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 rounded-3xl blur-3xl"></div>
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1713046184524-e8338098102e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHBhc3RlbCUyMGFydHxlbnwxfHx8fDE3Njc5NjAzNjB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Featured artwork"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Works Preview */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-medium mb-4">Featured Works</h2>
            <p className="text-lg text-muted-foreground">A glimpse into my latest creations</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                img: "https://images.unsplash.com/photo-1667980898743-fcfe470b7d2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMHBhaW50aW5nJTIwdGV4dHVyZXxlbnwxfHx8fDE3Njc5Nzc5MzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
                title: "Vibrant Dreams"
              },
              {
                img: "https://images.unsplash.com/photo-1734548775981-a1add95a5a81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3YXRlcmNvbG9yJTIwYXJ0fGVufDF8fHx8MTc2Nzk3NzkzMXww&ixlib=rb-4.1.0&q=80&w=1080",
                title: "Watercolor Serenity"
              },
              {
                img: "https://images.unsplash.com/photo-1720293315623-24354129a174?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGFydHdvcmslMjBkZXNpZ258ZW58MXx8fHwxNzY3OTM3OTEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
                title: "Abstract Expression"
              }
            ].map((work, index) => (
              <div
                key={index}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer transform transition-all hover:scale-105 hover:shadow-xl"
              >
                <ImageWithFallback
                  src={work.img}
                  alt={work.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/0 to-foreground/0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white text-xl font-medium">{work.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-full hover:shadow-lg hover:scale-105 transition-all"
            >
              See All Works
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
