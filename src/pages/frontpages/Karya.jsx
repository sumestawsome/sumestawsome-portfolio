import { useState, useEffect, useCallback } from 'react';
import {
  collection,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  getDocs,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../../lib/firebase';
import { updateMetaTags } from '../../utils/seo';
import karyaData from '../../data/karya.json';
import PageHeader from '../../components/PageHeader';
import { Star, FolderGit2, Search } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Heading,
  Input,
  Skeleton,
  Text,
} from '@/components/ui';

const PAGE_SIZE = 9;

function ExternalLinkIcon({ className = 'w-3.5 h-3.5' }) {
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
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function GridIcon({ className = 'w-4 h-4' }) {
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
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  );
}

export default function Karya({ onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [projects, setProjects] = useState([]);
  const [lastVisibleDoc, setLastVisibleDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [isUsingFallback, setIsUsingFallback] = useState(false);
  const [localOffset, setLocalOffset] = useState(PAGE_SIZE);

  const categories = [
    'Semua',
    'Web Development',
    'Desain Grafis',
    'Multimedia',
    'UI/UX Design',
  ];

  // Helper normalisasi dokumen Firestore ke bentuk objek kartu karya
  const mapDocToProject = (docSnap) => {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      slug: data.slug || docSnap.id,
      title: data.title || '',
      category: data.category || 'Web Development',
      badge: data.badge || '',
      desc: data.excerpt || data.description || '',
      thumbnail: data.coverImage || data.thumbnail || '',
      tools: Array.isArray(data.tags) ? data.tags : (Array.isArray(data.tools) ? data.tools : []),
      link: data.demoUrl || data.projectUrl || data.link || '#',
      isFeatured: Boolean(data.isFeatured),
      featuredLabel: data.featuredLabel || '',
      order: Number(data.order) || 99,
    };
  };

  // Muat batch pertama setiap kali kategori berubah
  const fetchInitialProjects = useCallback(async (cat) => {
    setLoading(true);
    setHasMore(true);
    setLastVisibleDoc(null);

    if (!isFirebaseConfigured || !db) {
      setIsUsingFallback(true);
      const filtered = cat === 'Semua'
        ? karyaData
        : karyaData.filter((k) => k.category === cat);
      setProjects(filtered.slice(0, PAGE_SIZE));
      setLocalOffset(PAGE_SIZE);
      setHasMore(filtered.length > PAGE_SIZE);
      setLoading(false);
      return;
    }

    try {
      let q;
      if (cat === 'Semua') {
        q = query(
          collection(db, 'projects'),
          orderBy('order', 'asc'),
          limit(PAGE_SIZE)
        );
      } else {
        q = query(
          collection(db, 'projects'),
          where('category', '==', cat),
          limit(PAGE_SIZE)
        );
      }

      const snap = await getDocs(q);

      if (!snap.empty) {
        let items = snap.docs.map(mapDocToProject);
        if (cat !== 'Semua') {
          items.sort((a, b) => a.order - b.order);
        }
        setProjects(items);
        setLastVisibleDoc(snap.docs[snap.docs.length - 1]);
        setHasMore(snap.docs.length === PAGE_SIZE);
        setIsUsingFallback(false);
      } else {
        setProjects([]);
        setLastVisibleDoc(null);
        setHasMore(false);
      }
    } catch (err) {
      console.warn('[Karya] Gagal memuat proyek dari Firestore, menggunakan data lokal:', err);
      setIsUsingFallback(true);
      const filtered = cat === 'Semua'
        ? karyaData
        : karyaData.filter((k) => k.category === cat);
      setProjects(filtered.slice(0, PAGE_SIZE));
      setLocalOffset(PAGE_SIZE);
      setHasMore(filtered.length > PAGE_SIZE);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const cleanup = updateMetaTags({
      title: 'Galeri Karya & Portofolio Rekayasa Web | Sumestawsome',
      description:
        'Eksplorasi pilihan proyek rekayasa web modern, perancangan antarmuka pengguna, dan multimedia kreatif dari Putu Agus Sumerta (sumestawsome).',
      canonical: 'https://sumestawsome.xyz/karya',
      ogImage:
        'https://res.cloudinary.com/dtjbo9dba/image/upload/v1791253452/Screenshot_2026-10-06_102344_sx1sey.png',
      ogType: 'website',
    });
    return cleanup;
  }, []);

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchInitialProjects(selectedCategory);
    });
  }, [selectedCategory, fetchInitialProjects]);

  // Muat batch berikutnya (Pagination dengan startAfter)
  const handleLoadMore = async () => {
    if (loadingMore || !hasMore) return;

    setLoadingMore(true);

    if (isUsingFallback) {
      const filtered = selectedCategory === 'Semua'
        ? karyaData
        : karyaData.filter((k) => k.category === selectedCategory);
      const nextBatch = filtered.slice(localOffset, localOffset + PAGE_SIZE);
      setProjects((prev) => [...prev, ...nextBatch]);
      const newOffset = localOffset + PAGE_SIZE;
      setLocalOffset(newOffset);
      if (newOffset >= filtered.length) {
        setHasMore(false);
      }
      setLoadingMore(false);
      return;
    }

    try {
      if (!lastVisibleDoc) {
        setHasMore(false);
        setLoadingMore(false);
        return;
      }

      let q;
      if (selectedCategory === 'Semua') {
        q = query(
          collection(db, 'projects'),
          orderBy('order', 'asc'),
          startAfter(lastVisibleDoc),
          limit(PAGE_SIZE)
        );
      } else {
        q = query(
          collection(db, 'projects'),
          where('category', '==', selectedCategory),
          startAfter(lastVisibleDoc),
          limit(PAGE_SIZE)
        );
      }

      const snap = await getDocs(q);

      if (!snap.empty) {
        let newItems = snap.docs.map(mapDocToProject);
        if (selectedCategory !== 'Semua') {
          newItems.sort((a, b) => a.order - b.order);
        }
        setProjects((prev) => [...prev, ...newItems]);
        setLastVisibleDoc(snap.docs[snap.docs.length - 1]);
        setHasMore(snap.docs.length === PAGE_SIZE);
      } else {
        setHasMore(false);
      }
    } catch (err) {
      console.error('[Karya] Gagal memuat batch berikutnya:', err);
      setHasMore(false);
    } finally {
      setLoadingMore(false);
    }
  };

  const visibleProjects = searchQuery.trim()
    ? projects.filter((p) => {
        const q = searchQuery.toLowerCase();
        return (
          (p.title || '').toLowerCase().includes(q) ||
          (p.desc || '').toLowerCase().includes(q) ||
          (Array.isArray(p.tools) && p.tools.some((t) => t.toLowerCase().includes(q)))
        );
      })
    : projects;

  return (
    <div className="min-h-screen bg-slate-100 pt-6 md:pt-8 pb-16 md:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader
          onNavigate={onNavigate}
          badgeText="KATALOG PORTOFOLIO"
          badgeIcon={<GridIcon className="w-3.5 h-3.5" />}
          title="Galeri Karya & Proyek"
          subtitle="Eksplorasi pilihan dalam pengembangan web modern, perancangan antarmuka pengguna, dan identitas visual berbasis standar industri."
        />

        {/* Filter Kategori & Pencarian */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <Button
                  key={cat}
                  size="sm"
                  variant={isActive ? 'primary' : 'white'}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </Button>
              );
            })}
          </div>

          <div className="w-full md:w-72">
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari judul atau teknologi..."
              leftIcon={<Search className="w-4 h-4" />}
            />
          </div>
        </div>

        {/* Loading State Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <Card key={n} className="p-4 flex flex-col justify-between space-y-4">
                <div>
                  <Skeleton className="aspect-video w-full mb-4" />
                  <Skeleton className="h-4 w-1/4 mb-3" />
                  <Skeleton className="h-6 w-3/4 mb-3" />
                  <Skeleton className="h-12 w-full mb-4" />
                  <div className="flex gap-2">
                    <Skeleton className="h-5 w-16" />
                    <Skeleton className="h-5 w-20" />
                  </div>
                </div>
                <div className="pt-4 border-t border-zinc-100 flex justify-end">
                  <Skeleton className="h-8 w-28" />
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <>
            {/* Grid Responsif */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleProjects.map((project) => (
                <Card
                  key={project.id || project.slug}
                  className="p-4 flex flex-col justify-between hover:border-zinc-400 transition-colors group"
                >
                  <div>
                    <div className="aspect-video w-full overflow-hidden rounded-none bg-zinc-100 relative border border-zinc-200 mb-4">
                      {project.thumbnail ? (
                        <img
                          src={project.thumbnail}
                          alt={project.title}
                          className="w-full h-full object-cover rounded-none transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-zinc-400 font-mono text-xs">
                          <FolderGit2 className="w-8 h-8 opacity-40 mb-1" />
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between mb-1.5 gap-2">
                      <span className="text-xs font-mono font-semibold text-semesta uppercase tracking-wider">
                        {project.category}
                      </span>
                      {project.isFeatured ? (
                        <Badge
                          variant="warning"
                          size="sm"
                          icon={<Star className="w-3 h-3 fill-amber-500 text-amber-600 shrink-0" />}
                        >
                          {project.featuredLabel || 'Terpilih'}
                        </Badge>
                      ) : null}
                    </div>

                    <Heading as="h3" className="text-[17px] leading-snug mb-2">
                      {project.title}
                    </Heading>

                    <Text variant="muted" className="text-[13px] sm:text-[14px] mb-4 line-clamp-3">
                      {project.desc}
                    </Text>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tools.map((tool, idx) => (
                        <Badge key={idx} variant="neutral" size="sm" className="normal-case tracking-normal">
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-zinc-100 flex items-center justify-end">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-semesta hover:bg-semesta/90 text-white text-xs font-semibold px-3.5 py-2 rounded-none inline-flex items-center gap-1.5 transition-colors shadow-none"
                    >
                      <span>Lihat Proyek</span>
                      <ExternalLinkIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </Card>
              ))}
            </div>

            {/* Empty State */}
            {visibleProjects.length === 0 ? (
              <EmptyState
                icon={<FolderGit2 className="w-6 h-6" />}
                title="Belum Ada Proyek"
                description={
                  searchQuery
                    ? `Tidak ada proyek yang cocok dengan pencarian "${searchQuery}".`
                    : `Tidak ada proyek yang ditemukan untuk kategori "${selectedCategory}".`
                }
                action={
                  searchQuery ? (
                    <Button variant="outline" size="sm" onClick={() => setSearchQuery('')}>
                      Reset Pencarian
                    </Button>
                  ) : null
                }
                className="my-8 bg-white"
              />
            ) : null}

            {/* Load More Pagination Button */}
            {visibleProjects.length > 0 && !searchQuery.trim() ? (
              <div className="mt-12 text-center">
                {hasMore ? (
                  <Button
                    variant="white"
                    size="lg"
                    loading={loadingMore}
                    onClick={handleLoadMore}
                  >
                    {loadingMore
                      ? 'Memuat Karya Berikutnya...'
                      : `Muat Lebih Banyak (${PAGE_SIZE} Karya)`}
                  </Button>
                ) : (
                  <Text variant="mono" className="text-xs text-zinc-500 uppercase tracking-wider">
                    Menampilkan seluruh {projects.length} karya dalam kategori ini
                  </Text>
                )}
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
