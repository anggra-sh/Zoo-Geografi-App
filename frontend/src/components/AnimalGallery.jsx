import { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Filter, Grid3x3, List, MapPin, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';

// Komponen slideshow sederhana tanpa Swiper untuk menghindari error
function AnimalSlideshow({ images, name }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!Array.isArray(images) || images.length === 0) return null;

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative w-full h-full">
      <img
        src={images[currentIndex]}
        alt={`${name} ${currentIndex + 1}`}
        className="w-full h-full object-cover"
      />
      {images.length > 1 && (
        <>
          <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-1 rounded-full hover:bg-black/70"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-1 rounded-full hover:bg-black/70"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {images.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${i === currentIndex ? 'bg-white' : 'bg-white/50'}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function AnimalGallery() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRegion, setFilterRegion] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedAnimal, setSelectedAnimal] = useState(null);

 
  const animals = [
    {
      name: 'Harimau Sumatera',
      scientificName: 'Panthera tigris sumatrae',
      region: 'Oriental',
      regionColor: 'hsl(var(--oriental))',
      deskripsi: 'subspesies harimau yang habitat aslinya di pulau Sumatera. memiliki ciri kulit loreng coklat kekuning-kuningan dengan garis-garis hitam vertikal dari kepala sampai ekor. Tinggi dapat mencapai 60 cm, dengan panjang 250 cm. Merupakan sub spesies Harimau terakhir yang ada di Indonesia.',
      habitat: 'Hutan hujan tropis',
      persebaran: 'Pulau Sumatera',
      status: 'Kritis',
      image: [
        '/images/Harimau Sumatera.jpg',
        '/images/Harimau Sumatera2.jpg',
        '/images/Harimau Sumatera3.jpg'
      ],
      diet: 'Karnivora',
      weight: '100-140 kg',
    },
    {
      name: 'Rusa Tutul',
      scientificName: 'Axis axis',
      region: 'Oriental',
      regionColor: 'hsl(var(--oriental))',
      deskripsi: 'Hewan herbivora yang menyukai segala jenis tumbuhan terutama rumput dan dedaunan. Ciri rusa totol yang membedakan dengan jenis rusa lainnya adalah terdapatnya totol - totol putih pada rambut tubuh (bulu) yang berwarna coklat.Rusa totol mempunyai tinggi tubuh sekitar 90 - 100cm. Rusa totol dewasa mempunyai berat antara 50 - 70kg untuk rusa jantan dan 40 - 50kg untuk rusa betina. Rusa jantan memiliki tanduk yang bercabang hingga dapat mencapai tinggi  75cm.',
      habitat: 'Padang rumput terbuka, dataran rendah, hutan gugur',
      persebaran: 'India, Nepal, dan Butan',
      status: 'Risiko rendah',
      image: [
        '/images/rusatutul.jpg',
        '/images/rusatutul1.jpg'
      ],
      diet: 'Herbivora',
      weight: '50-80 kg',
    },
    {
      name: 'Lutung Jawa',
      scientificName: 'Trachpithecus auratus',
      region: 'Oriental',
      regionColor: 'hsl(var(--oriental))',
      deskripsi: 'Primata berukuran sedang dari suku Cercopithecidae dan marga Trachypithecus. Lutung ini memiliki bulu berwarna hitam pekat dan panjangnya berkisar antara 46 dan 75 cm. Panjangnya, berkisar antara 61 dan 82 cm. Baik lutung jantan maupun betina memiliki area genital yang berwarna putih kekuningan yang membedakan warnanya dengan jelas.',
      habitat: 'Hutan pesisir, hutan pantai, dan hutan pegunungan ',
      persebaran: 'Jawa, Bali, dan Lombok',
      status: 'Rentan',
      image: [
        '/images/lutungjawa.jpg',
        '/images/lutungjawa1.jpg'
      ],
      diet: 'Omnivora',
      weight: '7-9 kg',
    },
    {
      name: 'Owa Agilis',
      scientificName: 'Hylobates agilis',
      region: 'Oriental',
      regionColor: 'hsl(var(--oriental))',
      deskripsi: 'Owa agilis merupakan salah satu yang primata berukuran paling kecil. Rata-rata bobot jantannya berada di kisaran beberapa kilogram, sementara betinanya sekitar 5,4 kg. Warna rambut tubuhnya bervariasi, mulai dari coklat hingga kehitaman. Ciri khas yang mudah dikenali adalah adanya alas (cap wajah) dan brewok berwarna keputihan yang membingkai wajahnya.',
      habitat: 'Hutan primer, hutan sekunder, perbukitan',
      persebaran: 'Semenanjung Malaya, Sumatera, Thailand Selatan, dan Kalimantan',
      status: 'Terancam',
      image: [
      '/images/owaagilis.jpg',
      '/images/owaagilis1.jpg',
      '/images/owaagilis2.jpg'
      ],
      diet: 'Omnivora',
      weight: '5-7 kg',
    },
    {
      name: 'Merak Hiijau',
      scientificName: 'Pavo muticus',
      region: 'Oriental',
      regionColor: 'hsl(var(--oriental))',
      deskripsi: 'Spesies burung besar ini memiliki bulu berwarna hijau keemasan yang mengkilap, menjadi ciri khas yang membedakannya dari jenis merak lain. Burung jantan dewasa berukuran sangat besar, dengan panjang tubuh yang dapat mencapai sekitar 300 cm karena penutup ekor yang panjang dan megah. Pada bagian kepala terdapat jambul tegak yang menambah keanggunannya. Burung betina memiliki ukuran yang lebih kecil dan warna bulu yang kurang mengkilap dibandingkan jantan.',
      habitat: 'Hutan dataran rendah terbuka',
      persebaran: 'Pulau Jawa',
      status: 'Langka',
      image: [
        '/images/merakhijau.jpg',
        '/images/merakhijau1.jpg',
        '/images/merakhijau2.jpg'
      ],
      diet: 'Herbivora (Granivora)',
      weight: '3-5 kg',
    },
    {
      name: 'Tekukur',
      scientificName: 'Spilopelia chinesis',
      region: 'Oriental',
      regionColor: 'hsl(var(--oriental))',
      deskripsi: 'Tekukur biasa (Spilopelia chinensis) adalah burung berukuran sedang, dengan panjang tubuh sekitar 30 cm. Warna bulunya cokelat kemerahan dengan nuansa jambon, sementara ekornya tampak cukup panjang dengan bulu ekor terluar yang memiliki tepi putih tebal. Bulu sayapnya berwarna lebih gelap dibandingkan tubuh, dan terdapat bercak-bercak hitam putih khas pada bagian leher. Bagian iris berwarna jingga, paruh berwarna hitam, dan kakinya berwarna merah.', 
      habitat: 'Taman, kebun, lahan pertanian',
      persebaran: 'Jawa, India, dan Cina Selatan',
      status: 'Risiko rendah',
      image: [
      '/images/tekukur.jpg',
      '/images/tekukur2.jpg'
      ],
      diet: 'Herbivora (Granivora)',
      weight: '100-160 g',
    },
    {
      name: 'Babi Rusa',
      scientificName: 'Babyrousa babyrussa',
      region: 'Wallacea',
      regionColor: 'hsl(var(--wallacea))',
      deskripsi: 'Babi rusa merupakan mamalia unik yang dikenal dengan bentuk gadingnya yang melengkung ke atas menembus kulit hidung pada jantan. Panjang tubuhnya berkisar antara 87–106 cm, dengan tinggi bahu mencapai 65–80 cm. Tubuhnya relatif ramping dibandingkan babi hutan lain, dengan kulit berwarna abu-abu kecoklatan dan rambut yang sangat tipis. Gading melengkung tersebut menjadi ciri khas sekaligus alat pertahanan pasif yang menunjukkan tingkat kematangan jantan. Penampilannya yang tidak biasa membuat babi rusa menjadi salah satu satwa endemik paling ikonik dari Sulawesi dan pulau-pulau sekitarnya.',
      habitat: 'Hutan hujan tropis dataran rendah, hutan rawa, daerah tepi rawa',
      persebaran: 'Sulawesi Utara, Sulawesi Tengah, Kepulauan Togian dan sekitarnya',
      status: 'Rentan',
      image: [
        '/images/babirusa.jpg',
        '/images/babirusa1.jpg',
        '/images/babirusa2.jpg'
      ],
      diet: 'Omnivora',
      weight: '45-100 kg',
    },
    {
      name: 'Anoa',
      scientificName: 'Bubalus depressicornis',
      region: 'Wallacea',
      regionColor: 'hsl(var(--wallacea))',
      deskripsi: 'Anoa adalah banteng kerdil endemik Sulawesi yang memiliki dua spesies: anoa dataran rendah dan anoa pegunungan. Hewan herbivora ini biasanya hidup soliter, memiliki tubuh kekar, kulit coklat tua hingga hitam, dan tanduk pendek yang tumbuh ke belakang. Anoa termasuk satwa yang terancam punah karena perburuan dan deforestasi, sehingga dilindungi secara hukum.',
      habitat: 'Hutan tropis, hutan dataran rendah, pegunungan, dan rawa-rawa',
      persebaran: 'Pulau Sulawesi dan Pulau Buton',
      status: 'Terancam',
      image: [
        '/images/anoa.jpg',
        '/images/anoa1.jpg',
        '/images/anoa2.jpg'
      ],
      diet: 'Herbivora',
      weight: '150-300 kg',
    },
     {
      name: 'Monyet Wolay',
      scientificName: 'Macaca nigra',
      region: 'Wallacea',
      regionColor: 'hsl(var(--wallacea))',
      deskripsi: 'Satwa endemik Indonesia. Termasuk jenis primata. Warna rambut seluruh tubuhnya hitam dan memiliki rambut berbentuk jambul di atas kepalanya, pantat berwarna merah muda. Tingginya sekitar 44-60 cm. Moncongnya lebih menonjol jika dibandingkan jenis lainnya.',
      habitat: 'Hutan primer dan sekunder Sulawesi, hutan dataran tinggi ketinggian 2000 mdpl',
      persebaran: 'Pulau Sulawesi bagian utara dan sekitarnya',
      status: 'Kritis',
      image: [
        '/images/monyetwolay.jpg',
        '/images/monyetwolay1.jpg',
        '/images/monyetwolay2.jpg'
      ],
      diet: 'Omnivora',
      weight: '7-15 kg',
    },
     {
      name: 'Monyet Boti',
      scientificName: 'Macaca Tonkeana',
      region: 'Wallacea',
      regionColor: 'hsl(var(--wallacea))',
      deskripsi: 'Termasuk jenis primata. Hewan ini memiliki tungkai yang kuat, moncong yang cukup panjang dan ekor pendek yang tidak mencolok. Dasar wajah didominasi warna hitam, dengan area cokelat ringan di pipi dan pantat. Panjang tubuh 42-68 cm, panjang ekornya 3-6 cm. Bobot jantan sekitar 14,9 kg dan bobot betina sekitar 9 kg. Hewan ini banyak menghabiskan sebagian besar waktunya untuk bergerak-gerak di kanopi pohon, tapi juga bergerak di atas tanah (terestrial)',
      habitat: 'Hutan hujan tropis, Hutan dataran rendah hingga hutan dataran tinggi mencapai 2000 mdpl, perladangan, perkebunan, dan pesisir',
      persebaran: 'Sulawesi Tengah dan Kepulauan Togian',
      status: 'Rentan',
      image: [
        '/images/monyetboti.jpg',
        '/images/monyetboti1.jpg',
        '/images/monyetboti2.jpg'
      ],
      diet: 'Omnivora',
      weight: '9-15 kg',
    },
     {
      name: 'Monyet Dige',
      scientificName: 'Macaca hecki',
      region: 'Wallacea',
      regionColor: 'hsl(var(--wallacea))',
      deskripsi: 'Spesies monyet endemik Sulawesi yang memiliki ciri khas seperti tubuh hitam kecokelatan, wajah lebar dengan jambul tegak, dan bantalan tungging (ischial callosity) berukuran besar seperti ginjal. Monyet ini menghabiskan sebagian besar waktunya di darat untuk mencari makan dari berbagai sumber seperti bunga, umbi, serangga, dan kadang vertebrata kecil.',
      habitat: 'Hutan hujan tropis Sulawesi dengan ketinggian sedang',
      persebaran: 'Pulau Sulawesi, khususnya di wilayah Tanah Genting Palu dari Palu hingga Gorontalo.',
      status: 'Rentan',
      image: [
        '/images/Monyet Dige.webp',
        '/images/Monyet Dige2.jpg',
        '/images/Monyet Dige3.jpg'
      ],
      diet: 'Omnivora',
      weight: '6-11 kg',
    },
     {
      name: 'Mambruk Victoria',
      scientificName: 'Goura victoria',
      region: 'Australis',
      regionColor: 'hsl(var(--australis))',
      deskripsi: 'Mambruk Victoria merupakan salah satu burung merpati terbesar di dunia, dengan tinggi sekitar 70–75 cm. Ciri khasnya terletak pada bulu berwarna biru keabu-abuan dan jambul menyerupai kipas renda berwarna biru muda di kepalanya, yang memberikan kesan anggun dan megah. Burung ini dinamai untuk menghormati Ratu Victoria dari Inggris.',
      habitat: 'Hutan dataran rendah dan rawa pesisir Papua dan Papua Nugini',
      persebaran: 'Papua dan Papua Nuguni',
      status: 'Terancam',
      image: [
        '/images/mambrukvictoria.jpg',
        '/images/mambrukvictoria1.jpg',
        '/images/mambrukvictoria2.jpg'
      ],
      diet: 'Herbivora (Granivora)',
      weight: '1-3,5 kg',
    },
     {
      name: 'Kakatua Sluphurea',
      scientificName: 'Cacatua sulphurea',
      region: 'Australis',
      regionColor: 'hsl(var(--asutralis))',
      deskripsi: 'Kakatua sulphurea dikenal dengan warna putih bersih dan jambul kuning cerah yang dapat ditegakkan. Burung berukuran sekitar 35 cm ini memiliki paruh kuat untuk memecah biji keras dan menggigit kulit buah. Suaranya keras dan nyaring, berfungsi sebagai alat komunikasi sosial serta tanda bahaya.',
      habitat: 'Savana, hutan kering, dan tebing berbatu. Biasanya bersarang di di lubang pohon besar.',
      persebaran: 'Nusa Tenggara, Sulawesi Tenggara, Timor, hingga Australia bagian utara.',
      status: 'Kritis',
      image: [
        '/images/kakatuasulphurea.jpg',
        '/images/kakatuasulphurea1.jpg'
      ],
      diet: 'Herbivora (Granivora)',
      weight: '0,3-0,9 kg',
    },
     {
      name: 'Pelikan Timor',
      scientificName: 'Pelecanus conspicillatus',
      region: 'Australis',
      regionColor: 'hsl(var(--australis))',
      deskripsi: 'Burung air yang memiliki kantung di bawah paruhnya, panjang tubuh 106 cm dan lebar bentangan sayap maksimum 1,83 m. Bulu didominasi warna putih, sayap berwarna hitam dan kertas paruh merah muda. Burung perenang yang baik, dengan kaki mereka yang pendek dan kuat serta berselaput.',
      habitat: 'Perairan dangkal yang memiliki sumber ikan melimpah seperti di danau, waduk dan rawa.',
      persebaran: 'Australia, Tasmania, juga tersebar secara luas ke utara, hingga ke Papua serta ke Indonesia bagian barat dan Pasifik bagian barat daya.',
      status: 'Risiko rendah',
      image: [
        '/images/pelikantimor.jpg',
        '/images/pelikantimor1.jpg',
        '/images/pelikantimor2.jpg'
      ],
      diet: 'Karnivora',
      weight: '4-13 kg',
    },
     {
      name: 'Burung Bayan',
      scientificName: 'Electus roratus',
      region: 'Australis',
      regionColor: 'hsl(var(--australis))',
      deskripsi: 'Burung Bayan atau Nuri Bayan merupakan salah satu burung paruh bengkok yang asli dari Indonesia. Panjang tubuh sekitar 38 cm dengan berat badan 375-550 gram. Burung Nuri Bayan jantan memiliki bulu yang didominasi hijau, sedangkan Nuri Bayan betina berbulu merah.',
      habitat: 'Hutan primer, hujan tropis primer dengan pohon-pohon besar yang tinggi, sekitar pantai.',
      persebaran: 'Kepulauan Maluku, Sumba, Tanimbar, Papua, Papua Nugini, Pulau Biak, Kepulauan Aru, Kepulauan Tanimbar, Australia Utara hingga Kepulauan Bismarck dan Solomon.',
      status: 'Terancam',
      image: [
        '/images/burungbayan.jpg',
        '/images/burungbayan1.jpg',
        '/images/burungbayan2.jpg'
      ],
      diet: 'Herbivora (Granivora)',
      weight: '375-550 g',
    },
     {
      name: 'Delimukan Tembaga',
      scientificName: 'Henicophaps albifrons',
      region: 'Australis',
      regionColor: 'hsl(var(--australis))',
      deskripsi: 'Sejenis burung merpati kekar yang dapat ditemukan di Papua tepatnya di Kepulauan Bismarck. Memiliki panjang tubuh sekitar 38 cm, tubuh berwarna gelap (abu-abu) dengan dahi keputih-putihan. Paruh panjang dan bahu berwarna perunggu berkilauan.',
      habitat: 'Daerah-daerah pertanian, hutan-hutan tropis dan subtropis basah dataran rendah dan montane, pada ketinggian 0-1200 mdpl.',
      persebaran: 'Pulau Papua barat, Pulau Yapen, dan Kepulauan Aru.',
      status: 'Risiko rendah',
      image: [
        '/images/delimukantembaga.png',
        '/images/delimukantembaga1.jpg',
        '/images/delimukantembaga2.jpg'
      ],
      diet: 'Herbivora (Granivora)',
      weight: '45-100 g',
    },
     {
      name: 'Kakatua Raja',
      scientificName: 'Probosciger aterrimus',
      region: 'Australis',
      regionColor: 'hsl(var(--australis))',
      deskripsi: 'Burung yang dapat ditemukan di daerah Australia, Papua Nugini, dan Irian Barat. Berat badannya dapat mencapai 1,1 kg dan dapat hidup hingga umur 40 tahun. Panjangnya sekitar 60 cm, memiliki pipi berwarna merah dan paruh besar berwarna kehitaman. Di kepalanya terdapat jambul yang dapat ditegakkan, panjangnya dapat mencapai 15 cm. Burung betinanya serupa dengan jantannya.',
      habitat: 'Hutan hujan tropis dataran rendah, hutan meranggas, hutan sekunder dan area tepi hutan pada ketinggian 1.300 mdpl',
      persebaran: 'di seluruh pulau Papua. Juga dapat dijumpai di kepulauan Aru, pulau Misool (Kepulauan Raja Ampat) dan beberapa pulau kecil lainnya. Selain itu, kakatua raja hidup pula di Australia dan Papua New Guinea.',
      status: 'Risiko rendah',
      image: [
        '/images/kakatuaraja.jpg',
        '/images/kakatuaraja1.jpg'
      ],
      diet: 'Herbivora (Granivora)',
      weight: '0,5-1,2 kg',
    },
    {
      name: 'Kasturi Raja',
      scientificName: 'Psittrichas fulgidus',
      region: 'Australis',
      regionColor: 'hsl(var(--australis))',
      deskripsi: 'Burung jenis ini memiliki ukuran tubuh terbesar diantara jenis burung nuri lainnya, panjang tubuhnya sekitar 46 cm. Paruh burung ini memiliki bentuk mirip dengan burung Elang, sehingga sering juga disebut Nuri Elang. Paruhnya berwarna kehitaman, bulu tubuhnya didominasi oleh warna hitam di bagian kepala, leher, hingga dada, dan bagian dasar tubuhnya. Perut berwarna merah hingga ekor.',
      habitat: 'Hutan hujan pegunungan, dataran tinggi Papua dengan dengan elevasi 100-1800 mdpl.',
      persebaran: 'Papua dan Papua Nugini',
      status: 'Rentan',
      image: [
        '/images/kasturiraja.jpg',
        '/images/kasturiraja1.jpg'
      ],
      diet: 'Herbivora (Granivora)',
      weight: '0,6-0,8 kg',
    },
  ];

  const filteredAnimals = animals.filter((animal) => {
    const matchesSearch =
      animal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      animal.scientificName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion =
      filterRegion === 'all' || animal.region === filterRegion;
    return matchesSearch && matchesRegion;
  });

  return (
    <section id="gallery" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <Badge className="mb-4 bg-secondary text-secondary-foreground">
            <Grid3x3 className="w-3 h-3 mr-1" />
            Galeri Fauna
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Galeri di Kebun Binatang Ragunan
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            Jelajahi berbagai spesies hewan dari tiga persebaran wilayah Indonesia yang kami temukan
            di Kebun Binatang Ragunan
          </p>
        </div>

        {/* Search and Filter */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Cari nama hewan atau nama ilmiah..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2">
              <Tabs value={filterRegion} onValueChange={setFilterRegion}>
                <TabsList className="h-12">
                  <TabsTrigger value="all">Semua</TabsTrigger>
                  <TabsTrigger value="Oriental">Oriental</TabsTrigger>
                  <TabsTrigger value="Wallacea">Wallacea</TabsTrigger>
                  <TabsTrigger value="Australis">Australis</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="max-w-6xl mx-auto mb-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Menampilkan {filteredAnimals.length} dari {animals.length} hewan
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAnimals.map((animal, index) => (
              <Card key={`${animal.scientificName}-${animal.region}-${index}`} className="overflow-hidden">
                {/* Image */}
                <div className="relative h-48 bg-muted">
                  {Array.isArray(animal.image) ? (
                    <AnimalSlideshow
                      images={animal.image}
                      name={animal.name}
                    />
                  ) : (
                    <img
                      src={animal.image}
                      alt={animal.name}
                      className="w-full h-full object-cover"
                    />
                  )}

                  <div className="absolute top-3 left-3">
                    <Badge
                      className="backdrop-blur-sm"
                      style={{ backgroundColor: animal.regionColor, color: "white" }}
                    >
                      {animal.region}
                    </Badge>
                  </div>

                  <div className="absolute top-3 right-3">
                    <Badge variant="secondary" className="backdrop-blur-sm">
                      {animal.status}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-base font-semibold text-foreground mb-1">{animal.name}</h3>
                  <p className="text-xs italic text-muted-foreground mb-3">{animal.scientificName}</p>

                   <div className="space-y-2 mt-auto">
                   <div className="flex items-start gap-2 text-xs text-muted-foreground">
                    <div className="flex-shrink-0 mt-1">
                       <BookOpen className="w-3 h-3" />
                       </div>
                      <p className="text-justify">
                        {animal.deskripsi}
                       </p>
                       </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <div className="flex-shrink-0 mt-1">
                      <MapPin className="w-3 h-3" />
                      </div>
                      {animal.habitat}
                     </div>
                   <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="flex-shrink-0 mt-1">
                       <MapPin className="w-3 h-3" />
                       </div>
                             {animal.persebaran}
                      </div>
                     

                    <div className="flex items-center gap-1 text-xs">
                      <Badge variant="outline">{animal.diet}</Badge>
                      <Badge variant="outline">{animal.weight}</Badge>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* No Results */}
          {filteredAnimals.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Tidak ada hasil
              </h3>
              <p className="text-sm text-muted-foreground">
                Coba ubah kata kunci pencarian atau filter wilayah
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}