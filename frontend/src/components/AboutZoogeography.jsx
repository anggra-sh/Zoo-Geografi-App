import { Card } from '@/components/ui/card';
import { MapPin, BookOpen, Telescope, Users } from 'lucide-react';

export default function AboutZoogeography() {
  const features = [
    {
      icon: MapPin,
      title: 'Pembagian Wilayah',
      description:
        'Indonesia memiliki tiga wilayah persebaran fauna: \n• Oriental (barat)\n• Wallacea (peralihan)\n• Australis (timur).',
    },
    {
      icon: Telescope,
      title: 'Observasi Lapangan',
      description:
        'Pelajari langsung melalui pengamatan hewan-hewan di Kebun Binatang Ragunan yang mewakili setiap wilayah yang di temukan oleh Kelompok 3.',
    },
    {
      icon: BookOpen,
      title: 'Pembelajaran Interaktif',
      description:
        'Media pembelajaran yang dirancang khusus untuk pembaca dengan pendekatan yang interaktif sehingga pembaca dapat belajar secara mandiri, mengakses materi kapan saja, serta memahami materi secara lebih visual dan menarik.',
    },
    {
      icon: Users,
      title: 'Bersama Kelompok 3',
      description:
        '• Anggrahita Sri Nastiti\n• Fadia Khoirunisa Prihambodo\n• Hekmal Akbar\n• Nabila Syafitri\n• Nisrina Fauziah Alimudin\n• Ridho Darmawan',
    },
    
  ];

  return (
   <section id="about" className="py-20 md:py-28 bg-background">
  <div className="container mx-auto px-4 sm:px-6 md:px-8">
    {/* Section Header */}
    <div className="max-w-3xl mx-auto text-center mb-16">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
        Apa yang membuat fauna Indonesia begitu beragam?
      </h2>
      <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl">
        Keanekaragaman fauna di Indonesia muncul dari adanya perbedaan geografis, iklim, dan habitat di setiap pulau, 
        yang memengaruhi cara hewan beradaptasi, mencari makan, dan berkembang biak. Perbedaan ini semakin jelas bila dilihat dari pembagian zona persebaran fauna, seperti wilayah Oriental, Peralihan, dan Australis. 
        Setiap zona memiliki hewan dengan ciri khasnya masing-masing.
      </p>
    </div>
  

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-6 hover:shadow-medium transition-smooth group cursor-default border-border bg-card"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
               <p
  className={`text-sm text-muted-foreground leading-relaxed ${
    feature.title === 'Bersama Kelompok 3' || feature.title === 'Pembagian Wilayah'
      ? 'whitespace-pre-line'
      : ''
  }`}
>
  {feature.description}
</p>



              </Card>
            );
          })}
        </div>

        {/* Wallace Line Info */}
        <Card className="max-w-4xl mx-auto p-8 md:p-10 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center flex-shrink-0">
              <MapPin className="w-8 h-8 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Garis Wallace
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Garis imajiner yang memisahkan fauna Oriental dan Australis,
                ditemukan oleh Alfred Russel Wallace pada tahun 1859. Wilayah di
                antara kedua garis ini disebut Wallacea atau zona peralihan,
                yang memiliki karakteristik fauna unik dari kedua wilayah.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-background rounded-full text-xs font-medium text-foreground">
                  Sumatera, Jawa, Kalimantan (Oriental)
                </span>
                <span className="px-3 py-1 bg-background rounded-full text-xs font-medium text-foreground">
                  Sulawesi, Nusa Tenggara, Maluku (Wallacea)
                </span>
                <span className="px-3 py-1 bg-background rounded-full text-xs font-medium text-foreground">
                  Papua, Kepulauan Aru (Australis)
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
