import { Leaf, Users, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Navigasi',
      links: [
        { name: 'Beranda', href: '#home' },
        { name: 'Tentang', href: '#about' },
        { name: 'Peta Interaktif', href: '#map' },
        { name: 'Wilayah', href: '#regions' },
      ],
    },
    {
      title: 'Eksplorasi',
      links: [
        { name: 'Wilayah Oriental', href: '#regions' },
        { name: 'Wilayah Wallacea', href: '#regions' },
        { name: 'Wilayah Australis', href: '#regions' },
        { name: 'Galeri Hewan', href: '#gallery' },
      ],
    },
    {
      title: 'Pembelajaran',
      links: [
        { name: 'Kuis Interaktif', href: '#quiz' },
        { name: 'Garis Wallace', href: '#about' },
        { name: 'Karakteristik Fauna', href: '#regions' },
      ],
    },
  ];

  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Leaf className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold">ZooGeografi K3</h3>
                <p className="text-sm text-background/80">Media Pembelajaran Interaktif</p>
              </div>
            </div>
            <p className="text-sm text-background/70 leading-relaxed mb-6">
              Platform pembelajaran interaktif untuk memahami keanekaragaman hewan berdasarkan persebaran wilayahnya di
              Kebun Binatang Ragunan Jakarta.
            </p>
            <div className="space-y-2 text-sm text-background/70">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Kebun Binatang Ragunan, Jakarta Selatan</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>Kelompok 3</span>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold text-base mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-sm text-background/70 hover:text-background transition-smooth inline-block"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <Separator className="bg-background/20" />

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/70 text-center md:text-left">
            © {currentYear} ZooGeografi Ragunan. Media pembelajaran untuk siswa SMP.
          </p>
          <div className="flex items-center gap-4">
            <a href="#home" className="text-sm text-background/70 hover:text-background transition-smooth">
              Kebijakan Privasi
            </a>
            <span className="text-background/30">•</span>
            <a href="#home" className="text-sm text-background/70 hover:text-background transition-smooth">
              Syarat & Ketentuan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
