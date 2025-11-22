import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, PawPrint } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);



  const navLinks = [
    { name: 'Beranda', href: '#home' },
    { name: 'Tentang', href: '#about' },
    { name: 'Peta Interaktif', href: '#map' },
    { name: 'Wilayah', href: '#regions' },
    { name: 'Galeri Hewan', href: '#gallery' },
    { name: 'Kuis', href: '#quiz' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md shadow-medium'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* logo */}
         <a href="#home" className="flex items-center gap-2 group">
  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center transition-smooth group-hover:scale-110">
    <PawPrint className="w-6 h-6 text-primary-foreground spin -rotate-45" />
  </div>
  <div>
    <h1 className="text-lg md:text-xl font-bold text-foreground">
      ZooGeografi
    </h1>
    <p className="text-xs text-black font-bold text-muted-foreground hidden md:block">
      Kelompok 3
    </p>
  </div>
</a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-smooth hover:bg-muted rounded-lg"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <div className="flex flex-col gap-4 mt-8">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="px-4 py-3 text-base font-medium text-foreground hover:bg-muted rounded-lg transition-smooth"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
