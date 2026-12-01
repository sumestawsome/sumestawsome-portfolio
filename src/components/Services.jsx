import { Palette, Video, Code2, Check, Wrench } from 'lucide-react';
import { Badge, Heading, Text } from '@/components/ui';

export default function Services() {
  const services = [
    {
      title: 'Desain Grafis',
      tools: 'Photoshop / Illustrator / Canva',
      desc: 'Pembuatan materi visual komunikatif untuk identitas brand, media sosial, banner promosi, hingga digital imaging beresolusi tinggi.',
      icon: Palette,
      items: [
        'Desain Konten & Feed Instagram',
        'Digital Imaging & Retouching Visual',
        'Poster, Banner, & Visual Branding',
        'Aset Grafis Siap Cetak & Digital',
      ],
    },
    {
      title: 'Video & Motion',
      tools: 'After Effects / Premiere / CapCut',
      desc: 'Produksi video animasi dan editing dinamis yang menyampaikan pesan edukasi atau promosi secara hidup dan tidak membosankan.',
      icon: Video,
      items: [
        'Motion Graphic Edukasi & Explainer',
        'Editing Video Pendek (Reels / TikTok)',
        'Bumper Intro & Title Animation',
        'Penyelarasan Audio & Visual Pace',
      ],
    },
    {
      title: 'Web Frontend',
      tools: 'React / Vite / Tailwind CSS',
      desc: 'Pengembangan antarmuka website modern dengan struktur kode rapi, loading gesit, responsif di berbagai gadget, dan estetika visual presisi.',
      icon: Code2,
      items: [
        'Landing Page Bisnis & Portofolio',
        'Single Page Application (SPA)',
        'Slicing Desain ke Kode Responsif',
        'Integrasi Komponen & Animasi Halus',
      ],
    },
  ];

  return (
    <section id="layanan" className="py-16 md:py-24 bg-white border-t border-zinc-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-zinc-200 gap-4">
          <div>
            <Badge
              variant="semesta"
              icon={<Wrench className="w-3.5 h-3.5" />}
              className="mb-3"
            >
              BIDANG KEAHLIAN &amp; LAYANAN
            </Badge>
            <Heading as="h2" className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Layanan Desain, Video, &amp; Website
            </Heading>
          </div>
          <Text variant="muted" className="text-sm sm:text-base max-w-md">
            Siap bantu wujudkan idemu, mulai dari materi desain visual, animasi video, sampai website modern yang responsif dan siap pakai.
          </Text>
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white border border-zinc-200 p-6 sm:p-8 rounded-none shadow-none transition-colors duration-150 ease-out hover:bg-semesta hover:border-semesta hover:-translate-y-1 flex flex-col justify-between relative cursor-pointer"
              >
                <div>
                  {/* Top Icon & Tools badge (Delay 120ms) */}
                  <div className="flex items-center justify-between mb-5 group-hover:animate-cascade-icon group-hover:text-white">
                    <span className="w-10 h-10 border border-zinc-200 text-semesta bg-white flex items-center justify-center rounded-none group-hover:bg-white/10 group-hover:border-white/20 group-hover:text-white">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="bg-zinc-50 text-zinc-400 border border-zinc-200 text-[10px] font-mono px-2 py-0.5 rounded-none group-hover:bg-white/10 group-hover:border-white/20 group-hover:text-white">
                      Pilar 0{index + 1}
                    </span>
                  </div>

                  {/* Title & Subtitle (Delay 170ms) */}
                  <div className="group-hover:animate-cascade-title">
                    <h3 className="font-sora text-zinc-900 font-bold text-lg sm:text-xl tracking-tight mb-1 group-hover:text-white">
                      {service.title}
                    </h3>
                    <p className="font-mono text-semesta text-xs font-semibold mb-4 group-hover:text-white/80">
                      {service.tools}
                    </p>
                    <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed mb-6 font-normal group-hover:text-white/90">
                      {service.desc}
                    </p>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-2.5 pt-4 border-t border-zinc-200 group-hover:border-white/20">
                    {service.items.map((item, itemIdx) => {
                      const cascadeClass =
                        itemIdx === 0
                          ? 'group-hover:animate-cascade-check-1'
                          : itemIdx === 1
                            ? 'group-hover:animate-cascade-check-2'
                            : itemIdx === 2
                              ? 'group-hover:animate-cascade-check-3'
                              : 'group-hover:animate-cascade-check-4';

                      return (
                        <div
                          key={itemIdx}
                          className={`flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 group-hover:text-white ${cascadeClass}`}
                        >
                          <span className="p-0.5 bg-semesta/10 text-semesta rounded-none shrink-0 mt-0.5 group-hover:bg-white/20 group-hover:text-white">
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          </span>
                          <span>{item}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
