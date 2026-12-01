import { useState, useEffect } from 'react';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../../lib/firebase';
import { updateMetaTags } from '../../utils/seo';
import BlogCard from '../../components/blog/BlogCard';
import { BookOpen, Sparkles, RefreshCw, Search } from 'lucide-react';
import {
  Alert,
  Button,
  Card,
  EmptyState,
  Heading,
  Input,
  Skeleton,
  Text,
} from '@/components/ui';

export default function Blog({ onNavigate = () => {} }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const cleanup = updateMetaTags({
      title: 'Blog & Catatan Rekayasa Web | sumestawsome.xyz',
      description:
        'Kumpulan artikel praktis, wawasan arsitektur web modern, deployment, dan desain visual presisi dari Sumestawsome.',
      canonical: 'https://sumestawsome.xyz/blog',
      ogType: 'website',
    });
    return cleanup;
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);

    if (!isFirebaseConfigured || !db) {
      setError('Konfigurasi Firebase belum aktif di .env.local.');
      setLoading(false);
      return;
    }

    try {
      let fetchedPosts = [];
      try {
        const q = query(
          collection(db, 'posts'),
          where('status', '==', 'published'),
          orderBy('publishedAt', 'desc')
        );
        const snapshot = await getDocs(q);
        fetchedPosts = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }));
      } catch (queryErr) {
        console.warn('Menggunakan pengurutan memori lokal:', queryErr.message);
        const qFallback = query(collection(db, 'posts'), where('status', '==', 'published'));
        const snapshot = await getDocs(qFallback);
        fetchedPosts = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }));
        fetchedPosts.sort(
          (a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0)
        );
      }

      setPosts(fetchedPosts);
    } catch (err) {
      console.error('Gagal memuat artikel blog:', err);
      setError('Gagal memuat daftar artikel dari database. Silakan coba kembali.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchPosts();
    });
  }, []);

  // Daftar 6 kategori baku Sumestawsome
  const STANDARD_CATEGORIES = [
    'Frontend',
    'Backend',
    'Database',
    'Fullstack & AI',
    'DevOps & Deployment',
    'Tutorial & Fundamental',
  ];

  // Ekstrak kategori unik dengan urutan baku
  const uniqueCategories = new Set(posts.map((p) => p.category).filter(Boolean));
  const orderedCategories = STANDARD_CATEGORIES.filter((c) => uniqueCategories.has(c));
  const categories = ['Semua', ...orderedCategories];

  // Filter berdasarkan kategori dan pencarian teks
  const filteredPosts = posts.filter((p) => {
    const matchCategory = selectedCategory === 'Semua' || p.category === selectedCategory;
    if (!matchCategory) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      (p.title || '').toLowerCase().includes(q) ||
      (p.excerpt || '').toLowerCase().includes(q) ||
      (Array.isArray(p.tags) && p.tags.some((t) => t.toLowerCase().includes(q)))
    );
  });

  // Artikel unggulan (isFeatured: true)
  const featuredPost =
    filteredPosts.find((p) => p.isFeatured) || (filteredPosts.length > 0 ? filteredPosts[0] : null);

  // Artikel grid reguler
  const regularPosts = featuredPost
    ? filteredPosts.filter((p) => p.id !== featuredPost.id && p.slug !== featuredPost.slug)
    : filteredPosts;

  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Seksi */}
        <div className="mb-12 border-b border-zinc-200 pb-8 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 bg-semesta inline-block" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-semesta flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" /> Publikasi &amp; Tulisan
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <Heading as="h1" className="text-3xl sm:text-4xl lg:text-5xl leading-tight">
                  Wawasan &amp; Rekayasa Web
                </Heading>
                <Text variant="lead" className="mt-2 text-zinc-600 max-w-2xl">
                  Dokumentasi solusi teknis, eksplorasi desain frontend, panduan deployment, dan
                  arsitektur perangkat lunak.
                </Text>
              </div>

              <div className="w-full md:w-72">
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari judul atau topik artikel..."
                  leftIcon={<Search className="w-4 h-4" />}
                />
              </div>
            </div>
          </div>

          {/* Kategori Filter Tabs */}
          {categories.length > 1 ? (
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  size="sm"
                  variant={selectedCategory === cat ? 'primary' : 'white'}
                  onClick={() => setSelectedCategory(cat)}
                  className="font-mono text-xs"
                >
                  {cat}
                </Button>
              ))}
            </div>
          ) : null}
        </div>

        {/* State: Loading */}
        {loading ? (
          <div className="space-y-6">
            <Card className="p-8 aspect-[21/9] flex flex-col justify-end space-y-3">
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </Card>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="p-5 h-80 space-y-4">
                  <Skeleton className="h-40 w-full" />
                  <Skeleton className="h-4 w-1/3" />
                  <Skeleton className="h-6 w-5/6" />
                </Card>
              ))}
            </div>
          </div>
        ) : null}

        {/* State: Error */}
        {!loading && error ? (
          <Alert variant="danger" title="Gagal Menghubungkan ke Database" className="mb-8">
            <div className="space-y-3 mt-1">
              <p>{error}</p>
              <Button
                variant="danger"
                size="sm"
                leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                onClick={fetchPosts}
                className="font-mono"
              >
                Coba Muat Ulang
              </Button>
            </div>
          </Alert>
        ) : null}

        {/* State: Empty */}
        {!loading && !error && filteredPosts.length === 0 ? (
          <EmptyState
            icon={<BookOpen className="w-6 h-6" />}
            title={
              posts.length === 0
                ? 'Belum Ada Artikel yang Dipublikasikan'
                : 'Artikel Tidak Ditemukan'
            }
            description={
              posts.length === 0
                ? 'Saat ini belum ada dokumen di koleksi Firestore dengan status "published". Data artikel yang diunggah akan otomatis muncul di sini.'
                : 'Tidak ada artikel yang cocok dengan filter kategori atau kata kunci pencarian Anda.'
            }
            action={
              posts.length > 0 ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedCategory('Semua');
                    setSearchQuery('');
                  }}
                >
                  Reset Filter
                </Button>
              ) : null
            }
            className="my-8 bg-white"
          />
        ) : null}

        {/* State: Success */}
        {!loading && !error && filteredPosts.length > 0 ? (
          <div>
            {featuredPost ? (
              <BlogCard post={featuredPost} onNavigate={onNavigate} isFeatured={true} />
            ) : null}

            {regularPosts.length > 0 ? (
              <div>
                <div className="flex items-center gap-2 mb-6 pb-2 border-b border-zinc-200">
                  <Sparkles className="w-4 h-4 text-semesta" />
                  <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-900">
                    Semua Artikel Terbaru ({regularPosts.length})
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                  {regularPosts.map((post) => (
                    <BlogCard key={post.slug || post.id} post={post} onNavigate={onNavigate} />
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
