import { Palette, Globe, Layers, Sparkles } from 'lucide-react';
import { Card, CardContent, Heading, Text } from '@/components/ui';

export default function MetricBar() {
  const metrics = [
    {
      title: '100+ Karya Visual',
      desc: 'Eksplorasi desain grafis & video dari tugas, kompetisi, hingga proyek nyata.',
      icon: Palette,
      label: 'Kreativitas',
    },
    {
      title: '10+ Web Selesai',
      desc: 'Aplikasi web fungsional yang sudah dibangun dan berhasil tayang.',
      icon: Globe,
      label: 'Web Dev',
    },
    {
      title: 'Estetika Lintas Media',
      desc: 'Paham ritme visual yang konsisten di poster, motion graphic, maupun antarmuka web.',
      icon: Layers,
      label: 'Kohesif',
    },
    {
      title: 'Workflow Cepat Berbasis AI',
      desc: 'Dibantu alur kerja AI terkini agar riset konsep dan penulisan kode jauh lebih cepat dan teruji.',
      icon: Sparkles,
      label: 'Efisiensi',
    },
  ];

  return (
    <section className="relative z-20 bg-slate-50 border-y border-zinc-200 py-8 shadow-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                key={index}
                className="hover:border-zinc-300 transition-colors flex flex-col justify-between"
              >
                <CardContent>
                  <div className="flex items-center justify-between mb-3">
                    <span className="p-2 bg-semesta/10 text-semesta border border-semesta/20 rounded-none">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-widest">
                      {item.label}
                    </span>
                  </div>
                  <Heading as="h3" className="text-lg mb-2">
                    {item.title}
                  </Heading>
                  <Text variant="muted" className="text-sm">
                    {item.desc}
                  </Text>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
