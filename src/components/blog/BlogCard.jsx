import { Clock, Calendar, ArrowRight, Eye } from 'lucide-react';
import { Avatar, Badge, Heading, Text } from '@/components/ui';

export default function BlogCard({ post, onNavigate = () => {}, isFeatured = false }) {
  if (!post) return null;

  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  const handleCardClick = (e) => {
    e.preventDefault();
    onNavigate('blog-detail', post.slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const coverUrl =
    post.coverImage?.url ||
    (typeof post.coverImage === 'string' && post.coverImage.trim() ? post.coverImage : '/placeholder-blog.svg');
  const coverAlt = post.coverImage?.alt || post.title || 'Thumbnail Blog';
  const authorName =
    post.author?.name || (typeof post.author === 'string' ? post.author : 'Admin Sumesta');
  const authorAvatar = post.author?.avatar || post.authorAvatar || '';

  if (isFeatured) {
    return (
      <article className="border-2 border-semesta bg-white p-6 sm:p-8 rounded-none shadow-none mb-10 transition-colors">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Cover Image */}
          <div className="lg:col-span-7">
            <a
              href={`/blog/${post.slug}`}
              onClick={handleCardClick}
              className="block group overflow-hidden border border-zinc-200 aspect-[16/9] bg-zinc-100 rounded-none relative"
            >
              <img
                src={coverUrl}
                alt={coverAlt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 rounded-none"
                loading="eager"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/placeholder-blog.svg';
                }}
              />
              <Badge
                variant="black"
                size="sm"
                className="absolute top-3 left-3 bg-semesta border-semesta text-white"
              >
                Unggulan
              </Badge>
            </a>
          </div>

          {/* Details */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant="semesta" size="sm">
                  {post.category || 'Teknologi'}
                </Badge>
                <span className="text-zinc-400 text-xs">•</span>
                <span className="text-xs text-zinc-500 flex items-center gap-1 font-mono">
                  <Clock className="w-3 h-3 text-semesta" /> {post.readingTime || 5} mnt baca
                </span>
                {typeof post.views === 'number' ? (
                  <>
                    <span className="text-zinc-400 text-xs">•</span>
                    <span className="text-xs text-zinc-500 flex items-center gap-1 font-mono">
                      <Eye className="w-3 h-3 text-semesta" /> {post.views} dilihat
                    </span>
                  </>
                ) : null}
              </div>

              <a href={`/blog/${post.slug}`} onClick={handleCardClick} className="block group">
                <Heading as="h2" className="text-2xl sm:text-3xl group-hover:text-semesta transition-colors leading-tight mb-3">
                  {post.title}
                </Heading>
              </a>

              <Text variant="muted" className="text-sm sm:text-base line-clamp-3 mb-6">
                {post.excerpt}
              </Text>
            </div>

            <div className="pt-4 border-t border-zinc-200 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Avatar src={authorAvatar} name={authorName} size="sm" />
                <div className="text-xs">
                  <p className="font-semibold text-zinc-900">{authorName}</p>
                  <p className="text-zinc-500 font-mono text-[11px] flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {formatDate(post.publishedAt)}
                  </p>
                </div>
              </div>

              <a
                href={`/blog/${post.slug}`}
                onClick={handleCardClick}
                className="inline-flex items-center gap-1 text-xs font-bold text-semesta hover:underline underline-offset-4"
              >
                Baca Selengkapnya <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="border border-zinc-200 bg-white hover:border-semesta/50 transition-colors flex flex-col justify-between rounded-none shadow-none group h-full">
      <div>
        {/* Cover Image & Media Area */}
        <a
          href={`/blog/${post.slug}`}
          onClick={handleCardClick}
          className="block aspect-[16/9] w-full overflow-hidden border-b border-zinc-200 relative bg-zinc-100 rounded-none"
        >
          <img
            src={coverUrl}
            alt={coverAlt}
            className="w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-105 group-hover:blur-sm rounded-none"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/placeholder-blog.svg';
            }}
          />

          <div className="absolute inset-0 bg-zinc-950/0 transition-colors duration-300 ease-out group-hover:bg-zinc-950/35 pointer-events-none" />

          <Badge
            variant="semesta"
            size="sm"
            className="absolute top-2.5 left-2.5 z-20 bg-white/95 backdrop-blur transition-all duration-300 ease-out group-hover:-translate-x-8 group-hover:opacity-0"
          >
            {post.category || 'Artikel'}
          </Badge>

          <div className="absolute inset-0 z-20 flex items-center justify-center p-4 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 bg-semesta text-white border border-white/25 font-sans text-xs font-bold px-4 py-2 rounded-none shadow-none opacity-0 translate-y-2 scale-95 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100">
              <span>Baca Sekarang</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </a>

        {/* Card Content */}
        <div className="p-5">
          <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2 font-mono">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-semesta" /> {formatDate(post.publishedAt)}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-semesta" /> {post.readingTime || 5} mnt
            </span>
            {typeof post.views === 'number' ? (
              <>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3 text-semesta" /> {post.views}
                </span>
              </>
            ) : null}
          </div>

          <a href={`/blog/${post.slug}`} onClick={handleCardClick} className="block">
            <Heading as="h3" className="text-lg group-hover:text-semesta transition-colors leading-snug mb-2 line-clamp-2">
              {post.title}
            </Heading>
          </a>

          <Text variant="muted" className="text-xs sm:text-sm line-clamp-2 mb-4">
            {post.excerpt}
          </Text>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 border-t border-zinc-100 flex items-center justify-between text-xs">
        <span className="text-zinc-600 font-medium">{authorName}</span>
        <a
          href={`/blog/${post.slug}`}
          onClick={handleCardClick}
          className="text-semesta font-semibold group-hover:underline inline-flex items-center gap-1 underline-offset-4"
        >
          Baca <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );
}
