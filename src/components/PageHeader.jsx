import { Badge, Heading, Text } from '@/components/ui';

export default function PageHeader({
  backLink = '/',
  backText = 'Kembali ke Beranda',
  badgeText,
  badgeIcon,
  title,
  subtitle,
  onNavigate,
}) {
  const handleBack = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="mb-8">
      {/* Baris Atas */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <a
          href={backLink}
          onClick={handleBack}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-zinc-700 bg-white border border-zinc-200 hover:bg-zinc-100 transition-colors rounded-none shadow-none"
        >
          <span>&larr;</span>
          <span>{backText}</span>
        </a>

        {badgeText ? (
          <Badge variant="semesta" size="sm" icon={badgeIcon}>
            {badgeText}
          </Badge>
        ) : null}
      </div>

      {/* Baris Bawah (Judul & Subtitle) */}
      <div className="border-b border-zinc-200 pb-6">
        <Heading as="h1" className="text-3xl sm:text-4xl font-extrabold text-slate-900">
          {title}
        </Heading>
        {subtitle ? (
          <Text variant="muted" className="text-sm sm:text-base max-w-2xl mt-2">
            {subtitle}
          </Text>
        ) : null}
      </div>
    </div>
  );
}
