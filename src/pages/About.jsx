import { useEffect } from 'react';
import {
  ArrowLeft,
  Award,
  GraduationCap,
  Briefcase,
  Calendar,
  Calculator,
  Palette,
  Video,
  Code,
  Cloud,
  Sparkles,
  MessageSquare,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import aboutProfile from '../assets/about-profile.png';
import PageHeader from '../components/PageHeader';
import { SOCIAL_SAME_AS, setJsonLdSchema, updateMetaTags } from '../utils/seo';
import { Badge, Button, Card, Heading, Text } from '@/components/ui';

function UserIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export default function About({ onNavigate }) {
  useEffect(() => {
    const cleanupMeta = updateMetaTags({
      title: 'Tentang Agus Sumerta | Profil & Perjalanan Kreatif - Sumestawsome',
      description:
        'Mengenal lebih dekat Agus Sumerta, web developer dan creative designer di balik Sumestawsome yang menggabungkan logika kode dengan estetika visual.',
      canonical: 'https://sumestawsome.xyz/about',
      ogType: 'profile',
      robots: 'index, follow',
    });

    const cleanupSchema = setJsonLdSchema('sumestawsome-about-schema', {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: 'Agus Sumerta',
        alternateName: 'Sumestawsome',
        url: 'https://sumestawsome.xyz/about',
        jobTitle: 'Web Developer & Creative Designer',
        description:
          'Web developer dan creative designer di balik Sumestawsome yang memadukan logika rekayasa web frontend dengan estetika desain visual.',
        sameAs: SOCIAL_SAME_AS,
      },
    });

    return () => {
      cleanupMeta();
      cleanupSchema();
    };
  }, []);

  const waUrl =
    'https://wa.me/6285119459703?text=Halo%20Mas%20Agus,%20saya%20tertarik%20untuk%20konsultasi%20proyek';

  const skillCategories = [
    {
      title: 'Desain Grafis',
      icon: Palette,
      desc: 'Bikin identitas visual, materi promosi, poster, sampai layout UI.',
      badges: [
        {
          name: 'Adobe Photoshop',
          src: 'https://img.shields.io/badge/Adobe%20Photoshop-31A8FF?style=for-the-badge&logo=Adobe%20Photoshop&logoColor=black',
        },
        {
          name: 'Adobe Illustrator',
          src: 'https://img.shields.io/badge/Adobe%20Illustrator-FF9A00?style=for-the-badge&logo=adobe%20illustrator&logoColor=white',
        },
        {
          name: 'Canva',
          src: 'https://img.shields.io/badge/Canva-%2300C4CC.svg?style=for-the-badge&logo=Canva&logoColor=white',
        },
        {
          name: 'Figma',
          src: 'https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white',
        },
      ],
    },
    {
      title: 'Video & Animasi',
      icon: Video,
      desc: 'Editing video cerita, dokumenter, dan animasi motion graphic.',
      badges: [
        {
          name: 'Adobe After Effects',
          src: 'https://img.shields.io/badge/Adobe%20After%20Effects-CF96FD?style=for-the-badge&logo=Adobe%20after%20effects&logoColor=393665',
        },
        {
          name: 'Adobe Premiere Pro',
          src: 'https://img.shields.io/badge/Adobe%20Premiere%20Pro-9999FF?style=for-the-badge&logo=Adobe%20Premiere%20Pro&logoColor=white',
        },
        {
          name: 'CapCut',
          src: 'https://img.shields.io/badge/CapCut-000000?style=for-the-badge&logo=capcut&logoColor=white',
        },
      ],
    },
    {
      title: 'Frontend Web',
      icon: Code,
      desc: 'Membangun tampilan web interaktif, ringan, dan nyaman di semua perangkat.',
      badges: [
        {
          name: 'React',
          src: 'https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB',
        },
        {
          name: 'Tailwind CSS',
          src: 'https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white',
        },
        {
          name: 'Vite',
          src: 'https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white',
        },
        {
          name: 'Next.js',
          src: 'https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white',
        },
      ],
    },
    {
      title: 'Cloud, Platform & AI',
      icon: Cloud,
      desc: 'Hosting kilat, manajemen versi, dan integrasi bantuan AI.',
      badges: [
        {
          name: 'Firebase',
          src: 'https://img.shields.io/badge/Firebase-039BE5?style=for-the-badge&logo=Firebase&logoColor=white',
        },
        {
          name: 'Cloudflare',
          src: 'https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=Cloudflare&logoColor=white',
        },
        {
          name: 'Git',
          src: 'https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white',
        },
        {
          name: 'Google Gemini',
          src: 'https://img.shields.io/badge/Google%20Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white',
        },
        {
          name: 'ChatGPT',
          src: 'https://img.shields.io/badge/ChatGPT-74aa9c?style=for-the-badge&logo=openai&logoColor=white',
        },
      ],
    },
  ];

  const timeline = [
    {
      period: '2024 - Sekarang',
      role: 'S1 Ilmu Komputer (Teknik Informatika) : UNDIKSHA',
      badge: 'Kuliah & Organisasi',
      icon: GraduationCap,
      desc: 'Kuliah sambil aktif di kepanitiaan IT sebagai divisi Publikasi & Dokumentasi (INTEGER #6 & MISION #6).',
    },
    {
      period: '2024 - 2025',
      role: 'Founder Gabutz.id (Layanan Desain Grafis & E-commerce)',
      badge: 'Inisiatif Mandiri',
      icon: Briefcase,
      desc: 'Merintis jasa desain visual mandiri untuk UMKM, toko Shopee, dan materi promosi lokal (resmi selesai per 2025).',
    },
    {
      period: '2021 - 2024',
      role: 'SMA Negeri Bali Mandara (Multimedia SPACE)',
      badge: 'Awal Eksplorasi',
      icon: Calendar,
      desc: 'Terjun mendokumentasikan belasan event besar sekolah serta berkolaborasi bareng RRI Pro 2 Singaraja sebagai video editor film pendek.',
    },
    {
      period: 'Masa SMP',
      role: 'Langganan Olimpiade Sains Nasional (OSN) Matematika',
      badge: 'Pondasi Logika',
      icon: Calculator,
      desc: 'Aktif berkompetisi dan sering menjuarai berbagai ajang olimpiade matematika tingkat nasional, lomba matematika di Undiksha, hingga lomba matematika antar-sekolah. Dari sinilah pondasi logika problem-solving terbentuk kuat.',
    },
  ];

  const certifications = [
    {
      title: 'Google for Education : Gemini Certified Student',
      issuer: 'Google for Education',
      type: 'Sertifikasi Global',
      date: '23 September 2026',
      credentialId: null,
      detail: 'Kualifikasi penguasaan AI dari Google (Google AI competencies), berlaku sampai tahun 2029',
      recipient: 'Putu Agus Sumerta Yasa',
    },
    {
      title: 'Graphic Design Fundamental',
      issuer: 'MySkill',
      type: 'Skill Specialization',
      date: '5 Agustus 2024',
      credentialId: null,
      detail: 'Menyelesaikan topik spesialisasi Graphic Design (17 Courses)',
      recipient: 'Putu Agus Sumerta Yasa',
    },
    {
      title: 'Canva for Design',
      issuer: 'MySkill',
      type: 'Skill Specialization',
      date: '5 September 2024',
      credentialId: 'MS-5/9/2024-cepfgXhOCNhO6B10QYA9',
      detail: 'Menyelesaikan topik spesialisasi Canva for Design selama 10 jam (10 Courses)',
      recipient: 'Putu Agus Sumerta Yasa',
    },
    {
      title: 'Adobe Photoshop',
      issuer: 'MySkill',
      type: 'Skill Specialization',
      date: '23 September 2025',
      credentialId: null,
      detail: 'Menyelesaikan topik spesialisasi Adobe Photoshop selama 15 jam (15 Courses)',
      recipient: 'Putu Agus Sumerta Yasa',
    },
    {
      title: 'Designing Using Canva',
      issuer: 'MySkill',
      type: 'Short Class',
      date: '23 Juli 2024',
      credentialId: null,
      detail: 'Short class Graphic Design bertema Designing Using Canva',
      recipient: 'Putu Agus Sumerta Yasa',
    },
    {
      title: 'Graphic Design Essentials',
      issuer: 'Canva Design School',
      type: 'Certificate of Completion',
      date: '22 Februari 2025',
      credentialId: 'a8d16f',
      detail: 'Penguasaan dasar elemen desain, tipografi, prinsip desain, teori warna, dan komposisi',
      recipient: 'PUTU AGUS SUMERTA YASA',
    },
    {
      title: 'Canva Essentials',
      issuer: 'Canva Design School',
      type: 'Certificate of Completion',
      date: '22 Februari 2025',
      credentialId: '5b46cf',
      detail: 'Navigasi Canva, kustomisasi template, penggunaan elemen grafis, dasar editing foto, dan kolaborasi',
      recipient: 'PUTU AGUS SUMERTA YASA',
    },
    {
      title: 'Paket Social Media Course: Jago Social Media',
      issuer: 'Udemy (Practiclass by Ngalup.co)',
      type: 'Certificate of Completion',
      date: '14 Juni 2025',
      credentialId: null,
      detail: 'Kursus strategi dan eksekusi media sosial terpadu (durasi 2 jam)',
      recipient: 'Putu Agus Sumerta Yasa',
    },
  ];

  const awards = [
    {
      badge: 'Juara 2',
      title: 'Juara 2 Lomba Poster Ilmiah',
      organizer: 'Dies Natalis Institut Desain & Bisnis (IDB) Bali',
      detail: 'Tahun 2023',
      desc: 'Visualisasi data ilmiah dengan struktur informasi yang estetik, komunikatif, dan tajam.',
    },
    {
      badge: 'Juara 2',
      title: 'Juara 2 Lomba Film Dokumenter',
      organizer: 'Peringatan Bulan Bung Karno',
      detail: 'Tahun 2023',
      desc: 'Penyuntingan video dokumenter sejarah dengan penataan ritme cerita, audio narasi, dan grading visual.',
    },
    {
      badge: 'Platform Internasional',
      title: 'Featured Designer di DesignCrowd.com',
      organizer: 'DesignCrowd International Contest',
      detail: 'Tahun 2024',
      desc: '2 desain lolos standar kurasi platform desain internasional bersaing dengan kreator global.',
    },
  ];

  return (
    <div className="pt-6 md:pt-8 pb-14 md:pb-16 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader
          onNavigate={onNavigate}
          badgeText="TENTANG SAYA"
          badgeIcon={<UserIcon className="w-3.5 h-3.5" />}
          title="Profil & Perjalanan Kreatif"
          subtitle="Mengenal lebih dekat dedikasi di balik rekayasa antarmuka web, logika kode, dan eksplorasi identitas visual."
        />

        <div className="space-y-16">
          {/* Hero Profil About */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm sm:max-w-md">
                <div className="border-2 border-zinc-900 bg-white p-3 rounded-none shadow-none">
                  <div className="aspect-[4/5] bg-slate-100 overflow-hidden flex items-center justify-center rounded-none">
                    <img
                      src={aboutProfile}
                      alt="Putu Agus Sumerta Yasa - sumestawsome"
                      className="w-full h-full object-cover select-none rounded-none"
                      loading="eager"
                    />
                  </div>
                  <div className="pt-3 pb-1 border-t border-zinc-200 mt-3 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-sora font-bold text-zinc-900 text-sm leading-tight">
                        Putu Agus Sumerta Yasa
                      </p>
                      <Text variant="mono" className="text-xs text-zinc-500">
                        sumestawsome &amp; Gabutz.id
                      </Text>
                    </div>
                    <Badge variant="semesta" size="sm">
                      S1 Ilmu Komputer
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <Heading as="h2" className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 leading-snug">
                &ldquo;Kalau aku punya logika yang baik di matematika, kayaknya aku bisa bikin desain yang
                ngesolve banyak masalah deh, <span className="text-semesta">apalagi ngoding yak?</span>&rdquo;
              </Heading>

              <div className="space-y-4">
                <Text variant="lead" className="text-slate-600">
                  Halo, aku Putu Agus Sumerta Yasa (biasa dipanggil Agus / Sumesta). Saat ini sedang
                  menempuh studi S1 Ilmu Komputer di Universitas Pendidikan Ganesha (UNDIKSHA).
                </Text>
                <Text variant="lead" className="text-slate-600">
                  Ketertarikanku pada dunia kreatif berawal dari mengotak-atik visual, mulai dari fotografi, editing video untuk film pendek, sampai desain grafis promosi. Di bangku kuliah, kepekaan visual itu aku padukan dengan rekayasa web frontend. Bagiku, website yang bagus bukan cuma kodenya jalan lancar, tapi bagaimana tampilannya enak dilihat, pesannya jelas, dan nyaman dipakai pengguna.
                </Text>
              </div>
            </div>
          </section>

          {/* Keahlian & Tools */}
          <section className="space-y-8 pt-4">
            <div className="border-b border-zinc-200 pb-4">
              <Heading as="h2" className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Keahlian &amp; Tools
              </Heading>
              <Text variant="muted" className="text-sm sm:text-base mt-1">
                Alat tempur dan teknologi yang sering aku pakai sehari-hari
              </Text>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {skillCategories.map((category, idx) => {
                const Icon = category.icon;
                return (
                  <Card
                    key={idx}
                    className="p-6 flex flex-col justify-between hover:border-semesta/50 transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="p-3 bg-semesta/10 text-semesta border border-semesta/20 rounded-none">
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="font-mono text-[11px] text-zinc-400">
                          #0{idx + 1}
                        </span>
                      </div>

                      <Heading as="h3" className="text-lg mb-2">
                        {category.title}
                      </Heading>

                      <Text variant="muted" className="text-sm mb-6">
                        {category.desc}
                      </Text>
                    </div>

                    <div className="pt-4 border-t border-zinc-100 flex flex-wrap gap-2">
                      {category.badges.map((badge, bIdx) => (
                        <img
                          key={bIdx}
                          src={badge.src}
                          alt={badge.name}
                          className="h-7 object-contain select-none rounded-none"
                          loading="lazy"
                        />
                      ))}
                    </div>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* Timeline Pengalaman & Jejak Langkah */}
          <section className="space-y-8 pt-4">
            <div className="border-b border-zinc-200 pb-4">
              <span className="font-mono text-xs text-semesta font-semibold uppercase tracking-wider">
                JEJAK LANGKAH
              </span>
              <Heading as="h2" className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Timeline Pengalaman &amp; Jejak Langkah
              </Heading>
            </div>

            <div className="relative border-l-2 border-zinc-300 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-10">
              {timeline.map((item, index) => {
                const ItemIcon = item.icon;
                return (
                  <div key={index} className="relative group">
                    <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 bg-semesta border-2 border-white ring-2 ring-semesta/40 inline-block rounded-none" />

                    <Card className="p-6 hover:border-zinc-400 transition-colors">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <Badge variant="semesta" size="sm">
                          {item.period}
                        </Badge>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 uppercase tracking-wider">
                          <ItemIcon className="w-3.5 h-3.5 text-semesta" />
                          <span>{item.badge}</span>
                        </span>
                      </div>

                      <Heading as="h3" className="text-xl mb-2">
                        {item.role}
                      </Heading>

                      <Text variant="muted" className="text-sm">
                        {item.desc}
                      </Text>
                    </Card>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Prestasi & Sertifikasi */}
          <section className="space-y-10 pt-4">
            <div className="border-b border-zinc-200 pb-4">
              <span className="font-mono text-xs text-semesta font-semibold uppercase tracking-wider">
                PENCAPAIAN &amp; KREDENSIAL
              </span>
              <Heading as="h2" className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Prestasi &amp; Sertifikasi
              </Heading>
              <Text variant="muted" className="text-sm sm:text-base mt-1">
                Kredensial keahlian terverifikasi dan jejak pencapaian kompetisi nyata.
              </Text>
            </div>

            {/* Subseksi 1: Lisensi & Sertifikasi Keahlian */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-semesta inline-block" />
                <Heading as="h3" className="text-lg sm:text-xl">
                  Lisensi &amp; Sertifikasi Keahlian
                </Heading>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {certifications.map((item, idx) => (
                  <Card
                    key={idx}
                    className="p-4 sm:p-5 hover:border-semesta/50 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <Badge variant="semesta" size="sm" icon={<Award className="w-3.5 h-3.5" />}>
                          {item.type}
                        </Badge>
                        <span className="font-mono text-[11px] text-zinc-400 font-medium">
                          #0{idx + 1}
                        </span>
                      </div>

                      <Heading as="h4" className="text-base mb-1.5 leading-snug">
                        {item.title}
                      </Heading>

                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-zinc-500 mb-2.5 font-mono">
                        <span className="font-semibold text-semesta">{item.issuer}</span>
                        <span>•</span>
                        <span>{item.date}</span>
                      </div>

                      {item.credentialId ? (
                        <div className="mb-2.5">
                          <Badge variant="neutral" size="sm" className="normal-case tracking-normal">
                            Credential ID: {item.credentialId}
                          </Badge>
                        </div>
                      ) : null}

                      <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed bg-zinc-50 p-2.5 border border-zinc-100 mb-3 rounded-none font-normal">
                        {item.detail}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-xs">
                      <span className="text-[11px] font-mono text-zinc-500 truncate mr-2">
                        Penerima: <span className="text-zinc-800 font-medium">{item.recipient}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 text-[11px] shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Terverifikasi</span>
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Subseksi 2: Penghargaan & Kompetisi */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-semesta inline-block" />
                <Heading as="h3" className="text-lg sm:text-xl">
                  Penghargaan &amp; Kompetisi
                </Heading>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {awards.map((item, idx) => (
                  <Card
                    key={idx}
                    className="p-4 sm:p-5 hover:border-semesta/50 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <Badge variant="semesta" size="sm" icon={<Award className="w-3.5 h-3.5" />}>
                          {item.badge}
                        </Badge>
                        <span className="font-mono text-[11px] text-zinc-400 font-medium">
                          #0{idx + 1}
                        </span>
                      </div>

                      <Heading as="h4" className="text-base mb-1.5 leading-snug">
                        {item.title}
                      </Heading>

                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-zinc-500 mb-2.5 font-mono">
                        <span className="font-semibold text-zinc-700">{item.organizer}</span>
                        <span>•</span>
                        <span>{item.detail}</span>
                      </div>

                      <Text variant="muted" className="text-xs sm:text-[13px]">
                        {item.desc}
                      </Text>
                    </div>

                    <div className="pt-3 mt-3 border-t border-zinc-100 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Rekam Jejak Terverifikasi</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Penutup */}
          <Card className="p-8 sm:p-12 text-center space-y-6">
            <Badge variant="semesta" icon={<Sparkles className="w-3.5 h-3.5" />}>
              KOLABORASI &amp; KONSULTASI
            </Badge>

            <Heading as="h2" className="text-2xl sm:text-3xl md:text-4xl font-extrabold max-w-2xl mx-auto">
              Gimana? Sudah siap kerja bareng sumestawsome?
            </Heading>

            <Text variant="muted" className="text-base max-w-xl mx-auto">
              Mau bikin desain, video promosi, atau diskusi bikin website? Ngobrol santai aja dulu,
              klik tombol di bawah.
            </Text>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-semesta hover:bg-semesta/90 text-white text-base font-semibold border border-semesta transition-colors rounded-none shadow-none"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Hubungi via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <Button
                variant="white"
                size="lg"
                leftIcon={<ArrowLeft className="w-4 h-4" />}
                onClick={() => {
                  onNavigate('home');
                  setTimeout(() => {
                    const el = document.getElementById('karya');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="w-full sm:w-auto"
              >
                Kembali ke Karya
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
