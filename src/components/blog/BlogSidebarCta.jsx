import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Button, Heading, Text } from '@/components/ui';

export default function BlogSidebarCta({ onNavigate = () => {} }) {
  const waUrl =
    'https://wa.me/6285119459703?text=Halo%20Mas%20Agus,%20saya%20membaca%20artikel%20blog%20dan%20tertarik%20konsultasi%20layanan';

  return (
    <div className="border-2 border-semesta p-6 bg-semesta/5 rounded-none shadow-none relative overflow-hidden">
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2 h-2 bg-semesta inline-block" />
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-semesta flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Kolaborasi Proyek
        </span>
      </div>

      <Heading as="h3" className="text-lg leading-snug mb-2">
        Butuh Solusi Desain Visual &amp; Web?
      </Heading>

      <Text variant="muted" className="text-sm mb-5">
        Konsultasikan proyek visual branding, motion graphics, atau pembuatan website modern bersama
        Sumestawsome.
      </Text>

      <div className="space-y-2.5">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-semesta hover:bg-semesta/90 text-white font-semibold py-2.5 px-4 text-center rounded-none shadow-none text-sm transition-colors flex items-center justify-center gap-1.5 group"
        >
          <span>Konsultasi via WhatsApp</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        <Button
          variant="outline"
          size="sm"
          fullWidth
          onClick={() => {
            onNavigate('layanan');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="bg-white/80"
        >
          Lihat Paket Layanan &amp; Harga
        </Button>
      </div>
    </div>
  );
}
