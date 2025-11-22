import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Info } from 'lucide-react';

export default function InteractiveMap({ onRegionSelect }) {
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const [activeRegion, setActiveRegion] = useState(null);

  const regions = [
    {
      id: 'oriental',
      name: 'Oriental',
      color: 'hsl(var(--oriental))',
      lightColor: 'hsl(var(--oriental-light))',
      description: 'Sumatera, Jawa, Kalimantan, Bali, dan pulau-pulau di sekitarnya.',
      characteristics: 'Fauna Asiatis: Harimau Sumatera, Rusa Tutul, Lutung Jawa, Merak Hijau',
      examples: ['Harimau Sumatera', 'Rusa Tutul', 'Merak Hijau'],
    },
    {
      id: 'wallacea',
      name: 'Wallacea (Peralihan)',
      color: 'hsl(var(--wallacea))',
      lightColor: 'hsl(var(--wallacea-light))',
      description: 'Sulawesi, Nusa Tenggara, Maluku, dan pulau-pulau sekitarnya',
      characteristics: 'Fauna Peralihan: Anoa, Babi Rusa.\n(Zona peralihan dengan fauna endemik unik)',
      examples: ['Anoa', 'Babirusa', 'Monyet Dige'],
    },
    {
      id: 'australis',
      name: 'Australis',
      color: 'hsl(var(--australis))',
      lightColor: 'hsl(var(--australis-light))',
      description: 'Papua, Kepulauan Aru, dan sekitarnya',
      characteristics: 'Fauna Australis: Kanguru, Kasuari, Kuskus',
      examples: ['Kanguru Pohon', 'Kasuari', 'Kuskus'],
    },
  ];

  const handleRegionClick = (region) => {
    setActiveRegion(region.id);
    onRegionSelect(region.id);
    document.getElementById('regions')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="map" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <Badge className="mb-4 bg-primary text-primary-foreground">
            <MapPin className="w-3 h-3 mr-1" />
            Peta Interaktif
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Persebaran Fauna di Indonesia
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            Klik pada setiap wilayah untuk mempelajari karakteristik dan fauna
            yang hidup di dalamnya
          </p>
        </div>

        {/* Interactive Map Visualization */}
        <div className="max-w-5xl mx-auto mb-12">
          <Card className="p-8 md:p-12 bg-card">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {regions.map((region, index) => (
                <div
                  key={region.id}
                  className="relative"
                  onMouseEnter={() => setHoveredRegion(region.id)}
                  onMouseLeave={() => setHoveredRegion(null)}
                >
                  <Button
  onClick={() => handleRegionClick(region)}
  className="w-full h-60 flex flex-col items-center justify-center gap-1 transition-smooth border-2"
  style={{
    backgroundColor:
      hoveredRegion === region.id || activeRegion === region.id
        ? region.color
        : region.lightColor,
    borderColor: region.color,
  }}
>
  <div className="overflow-hidden rounded-lg w-full h-40">
    <img
      src={
        region.id === "oriental"
          ? "/images/Oriental.png"
          : region.id === "wallacea"
          ? "/images/Wallacea.png"
          : region.id === "australis"
          ? "/images/Australis.png"
          : null
      }
      alt={`Peta ${region.name}`}
      className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
      style={{
        objectPosition:
          region.id === "oriental"
            ? "left center"
            : region.id === "wallacea"
            ? "center center"
            : region.id === "australis"
            ? "right center"
            : "center",
      }}
    />
  </div>

  <div className="text-center leading-tight mt-3">
    <h1 className="text-base font-bold mb-1">{region.name}</h1>
  </div>
</Button>

                </div>
              ))}
            </div>

            {/* Region Info Display */}
            {activeRegion && (
              <div className="mt-8 p-6 rounded-xl bg-muted/50 border border-border animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-start gap-3 mb-3">
                  <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">
                      {regions.find((r) => r.id === activeRegion)?.name}
                    </h4>
                    <div className="text-sm text-muted-foreground mb-3">
                       {regions
                        .find((r) => r.id === activeRegion)
                        ?.characteristics.split("\n")
                        .map((line, index) => (
                      <p key={index}>{line}</p>
                          ))}
                          </div>

                    <div className="flex flex-wrap gap-2">
                      {regions
                        .find((r) => r.id === activeRegion)
                        ?.examples.map((example, i) => (
                          <Badge key={i} variant="secondary">
                            {example}
                          </Badge>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {regions.map((region, index) => (
            <Card
              key={region.id}
              className="p-6 hover:shadow-medium transition-smooth cursor-pointer border-2"
              style={{ borderColor: region.color }}
              onClick={() => handleRegionClick(region)}
            >
              <div
                className="w-10 h-10 rounded-lg mb-4 flex items-center justify-center"
                style={{ backgroundColor: region.lightColor }}
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: region.color }}
                ></div>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Wilayah {region.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                {region.description}
              </p>
              <p className="text-xs text-muted-foreground whitespace-pre-line">
                {region.characteristics}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
