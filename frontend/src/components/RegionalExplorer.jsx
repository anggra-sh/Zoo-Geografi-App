import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Leaf, Sparkles, MapPin } from 'lucide-react';

export default function RegionalExplorer({ selectedRegion }) {
  const [activeTab, setActiveTab] = useState(selectedRegion || 'oriental');

  const regionData = {
    oriental: {
      name: 'Wilayah Oriental',
      color: 'hsl(var(--oriental))',
      lightColor: 'hsl(var(--oriental-light))',
      description:
        'Wilayah Oriental meliputi Sumatera, Jawa, Kalimantan, dan Bali. Karakteristik fauna dari wilayah ini cukup khas yaitu habitatnya sebagian besar berdiri di iklim tropis yang lembab dengan hutan lebat dan kerap pula merupakan ekosistem yang kaya serta beragam. Banyak spesies yang bersifat endemik yang artinya hanya ditemukan di wilayah tersebut dan juga terdapat banyak mamalia besar seperti gajah Asia, harimau, badak, serta primata seperti kera dan orangutan.',
      characteristics: [
        'Mamalia besar seperti gajah, harimau, dan badak',
        'Primata seperti orangutan dan berbagai jenis monyet',
        'Burung-burung tropis dengan warna cerah',
        'Reptil seperti ular python dan komodo',
      ],
      animals: [
        {
          name: 'Harimau Sumatera',
          scientificName: 'Panthera tigris sumatrae',
          habitat: 'Hutan hujan tropis',
          status: 'Kritis',
          description: 
          'Subspesies harimau terkecil yang berwarna jingga gelap bergaris tebal dan hidup di hutan hujan Sumatera sebagai predator puncak yang terancam punah.',
          image: '/images/Harimau Sumatera.jpg',
        },
        {
          name: 'Rusa Tutul',
          scientificName: 'Axis axis',
          habitat: 'Padang rumput terbuka, dataran rendah, hutan gugur',
          status: 'Risiko rendah',
          description:
            'Rusa berwarna cokelat dengan pola tutul putih yang hidup berkelompok di padang rumput dan hutan terbuka Asia Selatan.',
          image: '/images/rusatutul.jpg',
        },
        {
          name: 'Owa Agilis',
          scientificName: 'Hylobates agilis',
          habitat: 'Hutan primer, hutan sekunder, perbukitan',
          status: 'Terancam',
          description:
            'Kera besar endemik Indonesia yang menghabiskan sebagian besar waktu di pohon.',
          image: '/images/owaagilis.jpg',
        },
      ],
    },
    wallacea: {
      name: 'Wilayah Wallacea (Peralihan)',
      color: 'hsl(var(--wallacea))',
      lightColor: 'hsl(var(--wallacea-light))',
      description:
        'Wallacea adalah zona peralihan antara fauna Oriental dan Australis, meliputi Sulawesi, Nusa Tenggara, dan Maluku. Wilayah ini memiliki banyak spesies endemik yang unik.',
      characteristics: [
        'Spesies endemik yang tidak ditemukan di tempat lain',
        'Campuran karakteristik fauna Oriental dan Australis',
        'Adaptasi unik terhadap kondisi geografis kepulauan',
        'Tingkat endemisme yang sangat tinggi',
      ],
      animals: [
        {
          name: 'Monyet Wolay',
          scientificName: 'Macaca nigra',
          habitat: 'Hutan primer dan sekunder Sulawesi, hutan dataran tinggi ketinggian 2000 mdpl',
          status: 'Kritis',
          description:
            'primata berwarna hitam pekat dengan jambul tegak di kepala yang hidup di hutan Sulawesi Utara dan merupakan satwa endemik yang terancam punah.',
          image: '/images/monyetwolay.jpg',
        },
        {
          name: 'Anoa',
          scientificName: 'Bubalus depressicornis',
          habitat: 'Hutan tropis Sulawesi',
          status: 'Terancam',
          description:
            'Sapi liar terkecil di dunia, endemik Sulawesi dengan tinggi hanya 75 cm.',
          image: '/images/anoa.jpg',
        },
        {
          name: 'Babirusa',
          scientificName: 'Babyrousa babyrussa',
          habitat: 'Hutan hujan Sulawesi',
          status: 'Rentan',
          description:
            'Babi hutan unik dengan taring melengkung yang tumbuh menembus kulit.',
          image: '/images/babirusa.jpg',
        },
      ],
    },
    australis: {
      name: 'Wilayah Australis',
      color: 'hsl(var(--australis))',
      lightColor: 'hsl(var(--australis-light))',
      description:
        'Wilayah Australis meliputi Papua dan Kepulauan Aru. Fauna di wilayah ini memiliki kesamaan dengan fauna Australia, seperti marsupial dan burung-burung unik.',
      characteristics: [
        'Marsupial seperti kanguru pohon dan kuskus',
        'Burung-burung unik seperti cenderawasih dan kasuari',
        'Tidak ada mamalia plasenta besar',
        'Keanekaragaman reptil dan amfibi yang tinggi',
      ],
      animals: [
        {
          name: 'Pelikan Timor',
          scientificName: 'Pelecanus conspicillatus',
          habitat: 'Perairan dangkal yang memiliki sumber ikan melimpah seperti di danau, waduk dan rawa',
          status: 'Risiko rendah',
          description:
            'Burung air besar berkantong paruh yang hidup di perairan dangkal Nusa Tenggara dan Australia Utara, serta mencari makan dengan menangkap ikan secara berkelompok.',
          image: '/images/pelikantimor.jpg',
        },
        {
          name: 'Kasturi Raja',
          scientificName: 'Psittrichas fulgidus',
          habitat: 'Hutan hujan pegunungan, dataran tinggi Papua dengan dengan elevasi 100-1800 mdpl.',
          status: 'Rentan',
          description:
            'Burung nuri berwarna merah cerah yang endemik Papua dan dikenal aktif, bersuara nyaring, serta lincah terbang di hutan hujan.',
          image: '/images/kasturiraja.jpg',
        },
        {
          name: 'Kakatua Raja',
          scientificName: 'Probosciger aterrimus',
          habitat: 'Hutan hujan tropis dataran rendah, hutan meranggas, hutan sekunder dan area tepi hutan pada ketinggian 1.300 mdpl',
          status: 'Risiko rendah',
          description:
            'Burung kakatua berukuran besar berwarna hitam dengan jambul tinggi dan pipi merah, yang hidup di hutan Papua dan terkenal karena suaranya yang keras serta paruhnya yang sangat kuat.',
          image: '/images/kakatuaraja.jpg',
        },
      ],
    },
  };

  return (
    <section id="regions" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <Badge className="mb-4 bg-accent text-accent-foreground">
            <Leaf className="w-3 h-3 mr-1" />
            Eksplorasi Wilayah
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Kenali Fauna dari Setiap Wilayah
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            Jelajahi karakteristik unik dan hewan-hewan khas dari wilayah persebarannya di Indonesia
          </p>
        </div>

        {/* Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="max-w-6xl mx-auto"
        >
          <TabsList className="grid w-full grid-cols-3 mb-12 h-auto p-1 bg-muted">
            {Object.entries(regionData).map(([key, region]) => (
              <TabsTrigger
                key={key}
                value={key}
                className="py-3 px-4 data-[state=active]:bg-card data-[state=active]:shadow-soft text-sm sm:text-base"
              >
                <span className="hidden sm:inline">{region.name}</span>
                <span className="sm:hidden">
                  {region.name.split(' ')[1] || region.name}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(regionData).map(([key, region]) => (
            <TabsContent key={key} value={key} className="mt-0">
              {/* Region Overview */}
              <Card className="p-6 md:p-8 mb-8 border-2" style={{ borderColor: region.color }}>
                <div className="flex items-start gap-4 mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: region.lightColor }}
                  >
                    <MapPin className="w-6 h-6" style={{ color: region.color }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {region.name}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {region.description}
                    </p>
                  </div>
                </div>

                {/* Characteristics */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {region.characteristics.map((char, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Sparkles
                        className="w-4 h-4 flex-shrink-0 mt-1"
                        style={{ color: region.color }}
                      />
                      <p className="text-sm text-muted-foreground">{char}</p>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Animals Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {region.animals.map((animal, index) => (
                  <Card
                    key={index}
                    className="overflow-hidden hover:shadow-medium transition-smooth group flex flex-col"
                  >
                    {/* Animal Image */}
                    <div className="relative h-48 overflow-hidden bg-muted">
                      <img
  src={Array.isArray(animal.image) ? animal.image[0] : animal.image}
  alt={animal.name}
  className="w-full h-full object-cover group-hover:scale-110 transition-smooth duration-500"
/>

                      <div className="absolute top-3 right-3">
                        <Badge
                          className="backdrop-blur-sm"
                          style={{
                            backgroundColor: region.color,
                            color: 'white',
                          }}
                        >
                          {animal.status}
                        </Badge>
                      </div>
                    </div>

                    {/* Animal Info */}
                    <div className="p-5 flex-1 flex flex-col">
                      <h4 className="text-lg font-semibold text-foreground mb-1">
                        {animal.name}
                      </h4>
                      <p className="text-xs italic text-muted-foreground mb-3">
                        {animal.scientificName}
                      </p>
                      <p className="text-sm text-muted-foreground mb-4 flex-1">
                        {animal.description}
                      </p>
                      <div className="space-y-2 mt-auto">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          <span>{animal.habitat}</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
