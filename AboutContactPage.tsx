import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

export function AboutContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };
  
  return (
    <div className="min-h-[calc(100vh-5rem)]">
      {/* About Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-primary/20 to-secondary/20 rounded-3xl blur-3xl"></div>
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1647792845543-a8032c59cbdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBhcnQlMjBnYWxsZXJ5fGVufDF8fHx8MTc2Nzk0NTExOHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Artist workspace"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="space-y-6">
              <h1 className="text-5xl font-medium">About Me</h1>
              <div className="h-1 w-24 bg-gradient-to-r from-primary via-secondary to-accent rounded-full"></div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Hello! I'm a contemporary artist passionate about exploring the intersection of color, 
                emotion, and abstract forms. My work is inspired by the beauty of everyday moments and 
                the subtle interplay of light and shadow.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                With over a decade of experience, I've developed a unique style that combines traditional 
                techniques with modern aesthetics. Each piece I create is an invitation to pause, reflect, 
                and find beauty in unexpected places.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                <div className="p-6 bg-card rounded-2xl border border-border">
                  <h3 className="font-medium mb-2">Experience</h3>
                  <p className="text-muted-foreground">10+ Years</p>
                </div>
                <div className="p-6 bg-card rounded-2xl border border-border">
                  <h3 className="font-medium mb-2">Exhibitions</h3>
                  <p className="text-muted-foreground">25+ Shows</p>
                </div>
                <div className="p-6 bg-card rounded-2xl border border-border">
                  <h3 className="font-medium mb-2">Collections</h3>
                  <p className="text-muted-foreground">50+ Pieces</p>
                </div>
                <div className="p-6 bg-card rounded-2xl border border-border">
                  <h3 className="font-medium mb-2">Clients</h3>
                  <p className="text-muted-foreground">100+ Happy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Contact Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-medium mb-4">Get In Touch</h2>
            <p className="text-lg text-muted-foreground">
              I'd love to hear from you! Whether you're interested in commissioning a piece or just want to chat about art.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="p-6 bg-card rounded-2xl border border-border flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">Email</h3>
                  <p className="text-muted-foreground">artist@portfolio.com</p>
                </div>
              </div>
              
              <div className="p-6 bg-card rounded-2xl border border-border flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">Phone</h3>
                  <p className="text-muted-foreground">+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="p-6 bg-card rounded-2xl border border-border flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">Location</h3>
                  <p className="text-muted-foreground">New York, NY</p>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Your name"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-card border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block mb-2">Message</label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3 bg-card border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Tell me about your project..."
                  required
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full px-8 py-4 bg-primary text-primary-foreground rounded-full hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                Send Message
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
