import { useState, useEffect } from 'react';
import {
  collection,
  getDocs,
  doc,
  deleteDoc,
  updateDoc,
  query,
  where,
  Timestamp,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../../lib/firebase';
import AdminLayout from '../../components/admin/AdminLayout';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Star,
  Clock,
  RefreshCw,
  Loader2,
  TrendingUp,
  Share2,
  Smartphone,
  Monitor,
  FileText,
} from 'lucide-react';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  ConfirmDialog,
  EmptyState,
  Heading,
  IconButton,
  Input,
  ProgressBar,
  Skeleton,
  StatCard,
  StatusDot,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Text,
  useToast,
} from '@/components/ui';

export default function AdminBlogList({ onNavigate = () => {} }) {
  const toast = useToast();
  const [posts, setPosts] = useState([]);
  const [recentViews, setRecentViews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingViews, setLoadingViews] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [sortBy, setSortBy] = useState('latest'); // 'latest' | 'views'
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchArticles = async () => {
    setLoading(true);
    setError(null);

    if (!isFirebaseConfigured || !db) {
      setError('Firebase Firestore belum terhubung.');
      setLoading(false);
      return;
    }

    try {
      const snap = await getDocs(collection(db, 'posts'));
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));

      // Urutkan artikel terbaru di atas secara default
      list.sort((a, b) => new Date(b.publishedAt || b.updatedAt || 0) - new Date(a.publishedAt || a.updatedAt || 0));
      setPosts(list);
    } catch (err) {
      console.error('Gagal mengambil daftar artikel admin:', err);
      setError('Gagal memuat artikel dari database: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentViews = async () => {
    if (!isFirebaseConfigured || !db) return;
    setLoadingViews(true);
    try {
      const sevenDaysAgo = Timestamp.fromDate(
        new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      );
      const qViews = query(
        collection(db, 'post_views'),
        where('viewedAt', '>=', sevenDaysAgo)
      );
      const snap = await getDocs(qViews);
      const viewsList = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setRecentViews(viewsList);
    } catch (err) {
      console.warn('Catatan post_views Firestore (mungkin belum ada indeks atau data):', err.message);
      setRecentViews([]);
    } finally {
      setLoadingViews(false);
    }
  };

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchArticles();
      fetchRecentViews();
    });
  }, []);

  const handleReload = () => {
    fetchArticles();
    fetchRecentViews();
  };

  // Toggle status artikel (published <-> draft)
  const handleToggleStatus = async (post) => {
    const newStatus = post.status === 'published' ? 'draft' : 'published';
    setActionLoadingId(post.id);
    try {
      const docRef = doc(db, 'posts', post.slug || post.id);
      await updateDoc(docRef, {
        status: newStatus,
        updatedAt: new Date().toISOString(),
      });
      setPosts((prev) =>
        prev.map((item) =>
          item.id === post.id ? { ...item, status: newStatus } : item
        )
      );
      toast.success(
        newStatus === 'published' ? 'Artikel Diterbitkan' : 'Artikel Dipindah ke Draft',
        post.title
      );
    } catch (err) {
      toast.danger('Gagal Memperbarui Status', err.message);
    } finally {
      setActionLoadingId(null);
    }
  };

  // Toggle artikel unggulan (isFeatured true <-> false)
  const handleToggleFeatured = async (post) => {
    const newFeatured = !post.isFeatured;
    setActionLoadingId(post.id);
    try {
      const docRef = doc(db, 'posts', post.slug || post.id);
      await updateDoc(docRef, {
        isFeatured: newFeatured,
        updatedAt: new Date().toISOString(),
      });
      setPosts((prev) =>
        prev.map((item) =>
          item.id === post.id ? { ...item, isFeatured: newFeatured } : item
        )
      );
      toast.semesta(
        newFeatured ? 'Ditandai Sebagai Unggulan' : 'Dihapus dari Unggulan',
        post.title
      );
    } catch (err) {
      toast.danger('Gagal Memperbarui Unggulan', err.message);
    } finally {
      setActionLoadingId(null);
    }
  };

  // Konfirmasi hapus artikel
  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const post = deleteTarget;
    setActionLoadingId(post.id);
    try {
      const docRef = doc(db, 'posts', post.slug || post.id);
      await deleteDoc(docRef);
      setPosts((prev) => prev.filter((item) => item.id !== post.id));
      toast.success('Artikel Dihapus', `"${post.title}" telah dihapus permanen.`);
      setDeleteTarget(null);
    } catch (err) {
      toast.danger('Gagal Menghapus Artikel', err.message);
    } finally {
      setActionLoadingId(null);
    }
  };

  const filteredPosts = posts.filter((p) => {
    const q = searchQuery.toLowerCase();
    const titleMatch = (p.title || '').toLowerCase().includes(q);
    const categoryMatch = (p.category || '').toLowerCase().includes(q);
    const slugMatch = (p.slug || '').toLowerCase().includes(q);
    return titleMatch || categoryMatch || slugMatch;
  });

  const displayedPosts = [...filteredPosts].sort((a, b) => {
    if (sortBy === 'views') {
      return (b.views || 0) - (a.views || 0);
    }
    return new Date(b.publishedAt || b.updatedAt || 0) - new Date(a.publishedAt || a.updatedAt || 0);
  });

  const totalPublished = posts.filter((p) => p.status === 'published').length;
  const totalDraft = posts.filter((p) => p.status === 'draft').length;
  const totalFeatured = posts.filter((p) => p.isFeatured).length;
  const totalViews = posts.reduce((sum, p) => sum + (typeof p.views === 'number' ? p.views : 0), 0);
  const total7DayViews = recentViews.length;

  // Analitik Artikel Terpopuler 7 Hari Terakhir
  const articleViewsMap = {};
  recentViews.forEach((v) => {
    const key = v.slug || v.postId || v.title || 'untitled';
    if (!articleViewsMap[key]) {
      const matchedPost = posts.find((p) => (p.slug || p.id) === key || p.id === v.postId);
      articleViewsMap[key] = {
        key,
        title: matchedPost?.title || v.title || key,
        category: matchedPost?.category || v.category || 'Umum',
        slug: matchedPost?.slug || v.slug || key,
        count: 0,
      };
    }
    articleViewsMap[key].count += 1;
  });

  const topArticles7Days = Object.values(articleViewsMap)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const maxArticleViews = topArticles7Days.length > 0 ? topArticles7Days[0].count : 1;

  // Analitik Platform / Sumber Rujukan 7 Hari Terakhir
  const platformViewsMap = {};
  recentViews.forEach((v) => {
    const src = v.source || 'Direct / Langsung';
    platformViewsMap[src] = (platformViewsMap[src] || 0) + 1;
  });

  const platforms7Days = Object.entries(platformViewsMap)
    .map(([name, count]) => ({
      name,
      count,
      pct: total7DayViews > 0 ? Math.round((count / total7DayViews) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);

  const maxPlatformViews = platforms7Days.length > 0 ? platforms7Days[0].count : 1;

  // Perbandingan Perangkat (Mobile vs Desktop)
  const mobileViewsCount = recentViews.filter((v) => v.device === 'Mobile').length;
  const desktopViewsCount = recentViews.filter((v) => v.device === 'Desktop' || !v.device).length;
  const mobilePct = total7DayViews > 0 ? Math.round((mobileViewsCount / total7DayViews) * 100) : 0;
  const desktopPct = total7DayViews > 0 ? 100 - mobilePct : 0;

  return (
    <AdminLayout currentAdminView="blog-list" onNavigate={onNavigate}>
      {/* Top Bar / Stats */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <Heading as="h1" className="text-2xl sm:text-3xl">
            Manajemen Artikel Blog
          </Heading>
          <Text variant="mono" className="mt-1 text-zinc-400">
            Kelola publikasi, status rilis, dan sorotan artikel sumestawsome.xyz.
          </Text>
        </div>

        <Button
          variant="primary"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => onNavigate('admin-blog-create')}
          className="font-mono self-start md:self-auto"
        >
          Tambah Artikel Baru
        </Button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-6">
        <StatCard title="Total Artikel" value={posts.length} />
        <StatCard title="Published" value={totalPublished} accent="emerald" />
        <StatCard title="Draft" value={totalDraft} accent="amber" />
        <StatCard title="Unggulan" value={totalFeatured} accent="semesta" />
        <StatCard title="Total Views" value={totalViews} accent="semesta" />
        <StatCard title="Views 7 Hari" value={total7DayViews} accent="cyan" />
      </div>

      {/* 2-Column Analytics Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
        {/* Panel Kiri: Artikel Dikunjungi (7 Hari Terakhir) */}
        <Card className="flex flex-col justify-between">
          <CardHeader className="flex items-center justify-between py-3.5">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-semesta" />
              <h2 className="text-xs sm:text-sm font-bold text-white font-mono uppercase tracking-wider">
                Artikel Dikunjungi (7 Hari Terakhir)
              </h2>
            </div>
            <Badge variant="neutral" size="sm">
              {total7DayViews} tayangan
            </Badge>
          </CardHeader>
          <CardContent>
            {loadingViews ? (
              <div className="py-6 space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ) : topArticles7Days.length === 0 ? (
              <div className="py-8 text-center text-zinc-500 font-mono text-xs">
                Belum ada riwayat kunjungan dalam 7 hari terakhir.
              </div>
            ) : (
              <div className="space-y-4">
                {topArticles7Days.map((item, idx) => (
                  <div key={item.key || idx} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono text-zinc-500 text-[11px] flex-shrink-0">
                          #{idx + 1}
                        </span>
                        <span className="text-zinc-200 font-medium truncate" title={item.title}>
                          {item.title}
                        </span>
                        <Badge variant="neutral" size="sm" className="hidden sm:inline-flex shrink-0">
                          {item.category}
                        </Badge>
                      </div>
                      <span className="font-mono text-purple-300 font-bold text-xs flex-shrink-0">
                        {item.count} view{item.count > 1 ? 's' : ''}
                      </span>
                    </div>
                    <ProgressBar
                      value={item.count}
                      max={maxArticleViews}
                      color="semesta"
                      size="sm"
                    />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Panel Kanan: Platform Asal Pengunjung (7 Hari Terakhir) */}
        <Card className="flex flex-col justify-between">
          <CardHeader className="flex items-center justify-between py-3.5">
            <div className="flex items-center gap-2">
              <Share2 className="w-4 h-4 text-cyan-400" />
              <h2 className="text-xs sm:text-sm font-bold text-white font-mono uppercase tracking-wider">
                Platform Asal Pengunjung (7 Hari Terakhir)
              </h2>
            </div>
            <Badge variant="neutral" size="sm">
              {platforms7Days.length} platform
            </Badge>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-between">
            {loadingViews ? (
              <div className="py-6 space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ) : platforms7Days.length === 0 ? (
              <div className="py-8 text-center text-zinc-500 font-mono text-xs">
                Belum ada data sumber lalu lintas tercatat.
              </div>
            ) : (
              <div className="space-y-3.5">
                {platforms7Days.map((item, idx) => (
                  <div key={item.name || idx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-zinc-200">{item.name}</span>
                      <span className="text-zinc-400">
                        <strong className="text-white font-bold">{item.count}</strong> ({item.pct}%)
                      </span>
                    </div>
                    <ProgressBar
                      value={item.count}
                      max={maxPlatformViews}
                      color="emerald"
                      size="sm"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Rasio Perangkat: Mobile vs Desktop */}
            <div className="border-t border-zinc-800 pt-3.5 mt-5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400">
              <span className="text-zinc-500">Rasio Perangkat:</span>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5" title="Kunjungan dari perangkat Mobile">
                  <Smartphone className="w-3.5 h-3.5 text-semesta" />
                  <span>Mobile: <strong className="text-zinc-200">{mobileViewsCount}</strong> ({mobilePct}%)</span>
                </div>
                <div className="flex items-center gap-1.5" title="Kunjungan dari perangkat Desktop">
                  <Monitor className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Desktop: <strong className="text-zinc-200">{desktopViewsCount}</strong> ({desktopPct}%)</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search Bar & Sort Toggle */}
      <div className="mb-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="flex-1">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari berdasarkan judul, kategori, atau slug..."
            leftIcon={<Search className="w-4 h-4" />}
            rightIcon={
              searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-mono text-zinc-400 hover:text-white cursor-pointer"
                >
                  Reset
                </button>
              ) : null
            }
            className="font-mono text-xs sm:text-sm"
          />
        </div>

        {/* Sort Buttons */}
        <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-none p-1 gap-1 self-start sm:self-auto">
          <Button
            size="sm"
            variant={sortBy === 'latest' ? 'primary' : 'ghost'}
            leftIcon={<Clock className="w-3.5 h-3.5" />}
            onClick={() => setSortBy('latest')}
            className="font-mono"
          >
            Terbaru
          </Button>
          <Button
            size="sm"
            variant={sortBy === 'views' ? 'primary' : 'ghost'}
            leftIcon={<Eye className="w-3.5 h-3.5" />}
            onClick={() => setSortBy('views')}
            className="font-mono"
          >
            Views Terbanyak
          </Button>
        </div>
      </div>

      {/* Table Container */}
      {loading ? (
        <Card>
          <CardContent className="space-y-3 py-8">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </CardContent>
        </Card>
      ) : error ? (
        <Alert variant="danger" title="Gagal Memuat Artikel">
          <div className="space-y-3 mt-1">
            <p className="font-mono text-xs">{error}</p>
            <Button
              variant="danger"
              size="sm"
              leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
              onClick={handleReload}
              className="font-mono"
            >
              Muat Ulang
            </Button>
          </div>
        </Alert>
      ) : displayedPosts.length === 0 ? (
        <EmptyState
          icon={<FileText className="w-6 h-6" />}
          title={searchQuery ? 'Artikel Tidak Ditemukan' : 'Belum Ada Artikel'}
          description={
            searchQuery
              ? 'Tidak ada artikel yang cocok dengan pencarian Anda.'
              : 'Belum ada artikel di database. Mulai dengan membuat artikel pertama.'
          }
          action={
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={() => onNavigate('admin-blog-create')}
              className="font-mono"
            >
              Tambah Artikel
            </Button>
          }
        />
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader>Artikel</TableHeader>
              <TableHeader className="hidden md:table-cell">Kategori</TableHeader>
              <TableHeader>Status</TableHeader>
              <TableHeader className="text-center">Unggulan</TableHeader>
              <TableHeader className="text-center">Views</TableHeader>
              <TableHeader className="text-right">Aksi</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {displayedPosts.map((post) => {
              const isItemLoading = actionLoadingId === post.id;
              return (
                <TableRow key={post.id} className="group">
                  {/* Judul & Info */}
                  <TableCell>
                    <div className="flex items-start gap-3">
                      {post.coverImage?.url ? (
                        <img
                          src={post.coverImage.url}
                          alt=""
                          className="w-12 h-8 sm:w-16 sm:h-10 object-cover rounded-none border border-zinc-700 flex-shrink-0 bg-zinc-800"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = '/placeholder-blog.svg';
                          }}
                        />
                      ) : (
                        <div className="w-12 h-8 sm:w-16 sm:h-10 bg-zinc-800 border border-zinc-700 flex-shrink-0 flex items-center justify-center text-zinc-500 font-mono text-[10px]">
                          No img
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-bold text-white group-hover:text-semesta transition-colors line-clamp-1">
                          {post.title}
                        </p>
                        <p className="font-mono text-[11px] text-zinc-500 truncate max-w-xs sm:max-w-md">
                          /{post.slug}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  {/* Kategori */}
                  <TableCell className="hidden md:table-cell">
                    <Badge variant="neutral" size="sm">
                      {post.category || 'Umum'}
                    </Badge>
                  </TableCell>

                  {/* Status Toggle */}
                  <TableCell>
                    <button
                      type="button"
                      disabled={isItemLoading}
                      onClick={() => handleToggleStatus(post)}
                      className="px-2.5 py-1 border border-zinc-800 bg-zinc-950 hover:border-zinc-600 rounded-none transition-colors cursor-pointer disabled:opacity-50"
                      title="Klik untuk ubah status"
                    >
                      <StatusDot
                        status={post.status === 'published' ? 'published' : 'draft'}
                        label={post.status === 'published' ? 'Published' : 'Draft'}
                      />
                    </button>
                  </TableCell>

                  {/* Featured Toggle */}
                  <TableCell className="text-center">
                    <button
                      type="button"
                      disabled={isItemLoading}
                      onClick={() => handleToggleFeatured(post)}
                      className={`p-1.5 rounded-none border transition-colors cursor-pointer ${
                        post.isFeatured
                          ? 'bg-semesta text-white border-semesta'
                          : 'bg-zinc-800 text-zinc-500 border-zinc-700 hover:text-zinc-300'
                      }`}
                      title={post.isFeatured ? 'Artikel Unggulan (Aktif)' : 'Bukan Unggulan'}
                    >
                      {isItemLoading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Star className="w-3.5 h-3.5 fill-current" />
                      )}
                    </button>
                  </TableCell>

                  {/* Views Count */}
                  <TableCell className="text-center">
                    <Badge variant="neutral" size="sm" icon={<Eye className="w-3 h-3 text-semesta" />}>
                      {post.views || 0}
                    </Badge>
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <IconButton
                        variant="ghost"
                        size="sm"
                        onClick={() => onNavigate('blog-detail', post.slug)}
                        ariaLabel="Lihat Halaman Publik"
                        title="Lihat Halaman Publik"
                        className="border border-zinc-700 bg-zinc-800"
                        icon={<Eye className="w-3.5 h-3.5" />}
                      />
                      <IconButton
                        variant="outline"
                        size="sm"
                        onClick={() => onNavigate('admin-blog-edit', post.slug)}
                        ariaLabel="Edit Artikel"
                        title="Edit Artikel"
                        icon={<Edit className="w-3.5 h-3.5" />}
                      />
                      <IconButton
                        variant="danger"
                        size="sm"
                        disabled={isItemLoading}
                        onClick={() => setDeleteTarget(post)}
                        ariaLabel="Hapus Artikel"
                        title="Hapus Artikel"
                        icon={<Trash2 className="w-3.5 h-3.5" />}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}

      {/* ConfirmDialog Hapus Artikel */}
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        loading={Boolean(deleteTarget && actionLoadingId === deleteTarget.id)}
        title="Hapus Artikel Blog?"
        description={`Apakah Anda yakin ingin menghapus artikel "${deleteTarget?.title || ''}"? Tindakan ini tidak dapat dibatalkan.`}
        confirmLabel="Ya, Hapus Artikel"
        cancelLabel="Batal"
        variant="danger"
      />
    </AdminLayout>
  );
}
