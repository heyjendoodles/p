import { Link, useLocation } from 'react-router-dom';
import { Palette } from 'lucide-react';

export function Navigation() {
  const location = useLocation();
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };
  
  return (
    <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-primary via-secondary to-accent rounded-2xl flex items-center justify-center transform transition-transform group-hover:scale-110 group-hover:rotate-3">
              <Palette className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-medium bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Portfolio
            </span>
          </Link>
          
          <div className="flex gap-2">
            <Link
              to="/"
              className={`px-6 py-2.5 rounded-full transition-all ${
                isActive('/')
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'hover:bg-muted text-foreground'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`px-6 py-2.5 rounded-full transition-all ${
                isActive('/about')
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'hover:bg-muted text-foreground'
              }`}
            >
              About
            </Link>
            <Link
              to="/gallery"
              className={`px-6 py-2.5 rounded-full transition-all ${
                isActive('/gallery')
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'hover:bg-muted text-foreground'
              }`}
            >
              Gallery
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
