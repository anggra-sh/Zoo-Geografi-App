import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Map } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1737219239799-5dd1dbcd97e7"
          alt="Wildlife diversity"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-background/90 backdrop-blur-sm rounded-full mb-6 shadow-medium animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-foreground">
              Media Pembelajaran IPS Interaktif
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-background mb-6 leading-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150">
            Jelajahi Temuan Fauna
            <span className="block text-background/90 mt-2">
              di Kebun Binatang Ragunan
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-background/90 mb-8 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            Temukan fauna Indonesia dari tiga wilayah persebaran: Oriental,
            Peralihan (Wallacea), dan Australis di Kebun Binatang Ragunan
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-500">
            <Button
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 shadow-strong group px-8 py-6 text-base"
              onClick={() =>
                document
                  .getElementById('map')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <Map className="w-5 h-5 mr-2" />
              Mulai Jelajah
              <ArrowRight className="w-5 h-5 ml-2 transition-smooth group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-background/10 backdrop-blur-sm text-background border-background/30 hover:bg-background/20 px-8 py-6 text-base"
              onClick={() =>
                document
                  .getElementById('about')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              <BookOpen className="w-5 h-5 mr-2" />
              Pelajari Lebih Lanjut
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-16 max-w-2xl mx-auto">
            {[
              { number: '3', label: 'Persebaran Wilayah' },
              { number: '15+', label: 'Jenis Hewan' },
              { number: '10', label: 'Kuis Interaktif' },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-background/90 backdrop-blur-sm rounded-xl p-4 shadow-medium animate-in fade-in slide-in-from-bottom duration-700"
                style={{ animationDelay: `${600 + index * 100}ms` }}
              >
                <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">
                  {stat.number}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-background/50 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-background/70 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
