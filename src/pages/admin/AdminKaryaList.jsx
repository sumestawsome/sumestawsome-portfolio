import { useState, useEffect } from 'react';
import {
  collection,
  getDocs,
  doc,
  deleteDoc,
  updateDoc,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../../lib/firebase';
import AdminLayout from '../../components/admin/AdminLayout';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  ExternalLink,
  Star,
  Sparkles,
  RefreshCw,
  Loader2,
  FolderGit2,
} from 'lucide-react';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  ConfirmDialog,
  EmptyState,
  Heading,
  IconButton,
  Input,
  Skeleton,
  StatCard,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Text,
  useToast,
} from '@/components/ui';

export default function AdminKaryaList({ onNavigate = () => {} }) {
  const toast = useToast();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchProjects = async () => {
    setLoading(true);
    setError(null);

    if (!isFirebaseConfigured || !db) {
      setError('Firebase Firestore belum terhubung.');
      setLoading(false);
      return;
    }

    try {
      const snap = await getDocs(collection(db, 'projects'));
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));

      // Urutkan berdasarkan field order (angka kecil di atas), fallback ke createdAt
      list.sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99));
      setProjects(list);
    } catch (err) {
      console.error('Gagal mengambil daftar karya admin:', err);
      setError('Gagal memuat karya dari database: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchProjects();
    });
  }, []);

  // Quick Toggle Bintang (isFeatured true <-> false) secara real-time
  const handleToggleFeatured = async (project) => {
    const currentStatus = Boolean(project.isFeatured);
    const newFeatured = !currentStatus;
    const docId = project.slug || project.id;

    setActionLoadingId(docId);
    try {
      const docRef = doc(db, 'projects', docId);
      await updateDoc(docRef, {
        isFeatured: newFeatured,
        updatedAt: new Date().toISOString(),
      });

      setProjects((prev) =>
        prev.map((item) =>
          item.slug === docId || item.id === docId
            ? { ...item, isFeatured: newFeatured }
            : item
        )
      );

      toast.success(
        newFeatured ? 'Karya Terpilih Aktif' : 'Karya Dihapus dari Sorotan',
        newFeatured
          ? `"${project.title}" ditampilkan di Karya Terpilih Beranda.`
          : `"${project.title}" dihapus dari sorotan Beranda.`
      );
    } catch (err) {
      console.error('Gagal mengubah status bintang:', err);
      toast.danger('Gagal Memperbarui Bintang', err.message);
    } finally {
      setActionLoadingId(null);
    }
  };

  // Konfirmasi hapus karya
  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const project = deleteTarget;
    const docId = project.slug || project.id;
    setActionLoadingId(docId);

    try {
      const docRef = doc(db, 'projects', docId);
      await deleteDoc(docRef);
      setProjects((prev) => prev.filter((item) => item.id !== docId && item.slug !== docId));
      toast.success('Karya Dihapus', `"${project.title}" berhasil dihapus.`);
      setDeleteTarget(null);
    } catch (err) {
      console.error('Gagal menghapus karya:', err);
      toast.danger('Gagal Menghapus Karya', err.message);
    } finally {
      setActionLoadingId(null);
    }
  };

  const filteredProjects = projects.filter((p) => {
    const q = searchQuery.toLowerCase();
    const titleMatch = (p.title || '').toLowerCase().includes(q);
    const categoryMatch = (p.category || '').toLowerCase().includes(q);
    const badgeMatch = (p.badge || '').toLowerCase().includes(q);
    const slugMatch = (p.slug || '').toLowerCase().includes(q);
    const tagsMatch = Array.isArray(p.tags) && p.tags.some((t) => t.toLowerCase().includes(q));
    return titleMatch || categoryMatch || badgeMatch || slugMatch || tagsMatch;
  });

  const totalFeatured = projects.filter((p) => p.isFeatured).length;
  const totalWeb = projects.filter((p) => p.category === 'Web Development').length;
  const totalDesign = projects.filter((p) => p.category === 'Desain Grafis').length;
  const totalMultimedia = projects.filter((p) => p.category === 'Multimedia').length;
  const totalUIUX = projects.filter((p) => p.category === 'UI/UX Design').length;

  return (
    <AdminLayout currentAdminView="karya-list" onNavigate={onNavigate}>
      {/* Top Bar / Stats */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <Heading as="h1" className="text-2xl sm:text-3xl">
            Manajemen Katalog Karya
          </Heading>
          <Text variant="mono" className="mt-1 text-zinc-400">
            Kelola data portofolio, atur urutan tampilan, dan toggle bintang (featured) untuk beranda.
          </Text>
        </div>

        <Button
          variant="primary"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => onNavigate('admin-karya-create')}
          className="font-mono self-start md:self-auto"
        >
          Tambah Karya Baru
        </Button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
        <StatCard title="Total Karya" value={projects.length} />
        <StatCard title="Featured" value={totalFeatured} accent="amber" />
        <StatCard title="Web Dev" value={totalWeb} accent="cyan" />
        <StatCard title="Desain Grafis" value={totalDesign} accent="semesta" />
        <StatCard title="Multimedia" value={totalMultimedia} accent="emerald" />
        <StatCard title="UI/UX Design" value={totalUIUX} accent="semesta" />
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari berdasarkan judul, kategori, badge, atau teknologi..."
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

      {/* Table Container */}
      {loading ? (
        <Card>
          <CardContent className="space-y-3 py-8">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </CardContent>
        </Card>
      ) : error ? (
        <Alert variant="danger" title="Gagal Memuat Katalog Karya">
          <div className="space-y-3 mt-1">
            <p className="font-mono text-xs">{error}</p>
            <Button
              variant="danger"
              size="sm"
              leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
              onClick={fetchProjects}
              className="font-mono"
            >
              Muat Ulang
            </Button>
          </div>
        </Alert>
      ) : filteredProjects.length === 0 ? (
        <EmptyState
          icon={<FolderGit2 className="w-6 h-6" />}
          title={searchQuery ? 'Karya Tidak Ditemukan' : 'Belum Ada Karya'}
          description={
            searchQuery
              ? 'Tidak ada karya yang cocok dengan kata kunci pencarian Anda.'
              : 'Belum ada karya di database Firestore. Mulai tambahkan karya portofolio Anda.'
          }
          action={
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={() => onNavigate('admin-karya-create')}
              className="font-mono"
            >
              Tambah Karya Baru
            </Button>
          }
        />
      ) : (
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader>Karya</TableHeader>
              <TableHeader className="hidden md:table-cell">Kategori</TableHeader>
              <TableHeader className="hidden lg:table-cell">Badge</TableHeader>
              <TableHeader className="text-center">Urutan</TableHeader>
              <TableHeader className="text-center">Bintang (Beranda)</TableHeader>
              <TableHeader className="text-right">Aksi</TableHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredProjects.map((project) => {
              const docId = project.slug || project.id;
              const isItemLoading = actionLoadingId === docId;
              const cover = project.coverImage || project.thumbnail;
              const link = project.demoUrl || project.projectUrl || project.link;

              return (
                <TableRow key={docId} className="group">
                  {/* Cover & Info */}
                  <TableCell>
                    <div className="flex items-start gap-3">
                      {cover ? (
                        <img
                          src={cover}
                          alt=""
                          className="w-14 h-9 sm:w-16 sm:h-10 object-cover rounded-none border border-zinc-700 flex-shrink-0 bg-zinc-800"
                        />
                      ) : (
                        <div className="w-14 h-9 sm:w-16 sm:h-10 bg-zinc-800 border border-zinc-700 flex-shrink-0 flex items-center justify-center text-zinc-500 font-mono text-[10px] rounded-none">
                          No img
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-bold text-white group-hover:text-semesta transition-colors line-clamp-1">
                          {project.title}
                        </p>
                        <p className="font-mono text-[11px] text-zinc-500 truncate max-w-xs sm:max-w-md">
                          /{project.slug}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  {/* Kategori */}
                  <TableCell className="hidden md:table-cell">
                    <Badge variant="neutral" size="sm">
                      {project.category || 'Lainnya'}
                    </Badge>
                  </TableCell>

                  {/* Badge */}
                  <TableCell className="hidden lg:table-cell">
                    {project.badge ? (
                      <Badge variant="semesta" size="sm" icon={<Sparkles className="w-2.5 h-2.5" />}>
                        {project.badge}
                      </Badge>
                    ) : (
                      <span className="text-zinc-600 font-mono text-xs">-</span>
                    )}
                  </TableCell>

                  {/* Urutan (Order) */}
                  <TableCell className="text-center font-mono text-xs text-zinc-400">
                    #{project.order || 99}
                  </TableCell>

                  {/* Quick Toggle Bintang (Featured) */}
                  <TableCell className="text-center">
                    <button
                      type="button"
                      disabled={isItemLoading}
                      onClick={() => handleToggleFeatured(project)}
                      className={`p-1.5 rounded-none border transition-colors inline-flex items-center justify-center cursor-pointer ${
                        project.isFeatured
                          ? 'bg-amber-500/20 text-amber-400 border-amber-500/50 hover:bg-amber-500/30'
                          : 'bg-zinc-800 text-zinc-600 border-zinc-700 hover:text-zinc-400 hover:bg-zinc-700'
                      }`}
                      title={
                        project.isFeatured
                          ? `Karya Terpilih: "${project.featuredLabel || 'Terpilih'}" (Klik untuk nonaktifkan)`
                          : 'Bukan Terpilih (Klik untuk jadikan Karya Terpilih di Beranda)'
                      }
                    >
                      {isItemLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
                      ) : (
                        <Star
                          className={`w-4 h-4 ${
                            project.isFeatured ? 'fill-amber-400 text-amber-400' : 'text-zinc-500'
                          }`}
                        />
                      )}
                    </button>
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {link ? (
                        <a
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-8 h-8 inline-flex items-center justify-center text-zinc-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-none transition-colors"
                          title="Buka Live URL / Demo"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : null}

                      <IconButton
                        variant="outline"
                        size="sm"
                        onClick={() => onNavigate('admin-karya-edit', project.slug)}
                        ariaLabel="Edit Karya"
                        title="Edit Karya"
                        icon={<Edit className="w-3.5 h-3.5" />}
                      />

                      <IconButton
                        variant="danger"
                        size="sm"
                        disabled={isItemLoading}
                        onClick={() => setDeleteTarget(project)}
                        ariaLabel="Hapus Karya"
                        title="Hapus Karya"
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

      {/* ConfirmDialog Hapus Karya */}
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        loading={Boolean(deleteTarget && actionLoadingId === (deleteTarget.slug || deleteTarget.id))}
        title="Hapus Karya Portofolio?"
        description={`Apakah Anda yakin ingin menghapus karya "${deleteTarget?.title || ''}"? Tindakan ini akan menghapus data dari koleksi Firestore secara permanen.`}
        confirmLabel="Ya, Hapus Karya"
        cancelLabel="Batal"
        variant="danger"
      />
    </AdminLayout>
  );
}
