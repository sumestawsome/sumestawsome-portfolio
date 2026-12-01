import { useState, useEffect } from 'react';
import {
  collection,
  getDocs,
  doc,
  setDoc,
  deleteDoc,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../../lib/firebase';
import { uploadBlogImage } from '../../lib/uploader';
import { slugify } from '../../utils/slugify';
import AdminLayout from '../../components/admin/AdminLayout';
import {
  Users,
  Edit,
  Trash2,
  Loader2,
  ExternalLink,
  CheckCircle2,
  RefreshCw,
  UserCheck,
  X,
} from 'lucide-react';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  ConfirmDialog,
  EmptyState,
  FileDropzone,
  FormField,
  Heading,
  IconButton,
  Input,
  Skeleton,
  Text,
  useToast,
} from '@/components/ui';

export default function AdminAuthors({ onNavigate = () => {} }) {
  const toast = useToast();
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [formData, setFormData] = useState({
    id: '',
    name: '',
    role: '',
    avatar: '',
    url: 'https://sumestawsome.xyz',
  });

  const fetchAuthors = async () => {
    setLoading(true);
    setErrorMessage(null);

    if (!isFirebaseConfigured || !db) {
      setErrorMessage('Firebase Firestore belum terhubung.');
      setLoading(false);
      return;
    }

    try {
      const snap = await getDocs(collection(db, 'authors'));
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setAuthors(list);
    } catch (err) {
      console.error('Gagal mengambil daftar penulis:', err);
      setErrorMessage('Gagal memuat data penulis: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    Promise.resolve().then(() => {
      fetchAuthors();
    });
  }, []);

  // Handle upload avatar via uploader.js dengan penamaan ramah SEO
  const handleAvatarFileChange = async (fileOrEvent) => {
    const file = fileOrEvent?.target ? fileOrEvent.target.files?.[0] : fileOrEvent;
    if (!file) return;

    setUploadingAvatar(true);
    setErrorMessage(null);
    try {
      const authorPrefix = formData.name ? `avatar-${formData.name}` : 'avatar-author';
      const uploadedUrl = await uploadBlogImage(file, authorPrefix);
      setFormData((prev) => ({
        ...prev,
        avatar: uploadedUrl,
      }));
      toast.success('Foto Profil Diunggah', 'URL avatar berhasil diperbarui.');
    } catch (err) {
      console.error('Gagal upload avatar:', err);
      toast.danger('Gagal Upload Avatar', err.message);
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleEditClick = (author) => {
    setEditingId(author.id);
    setFormData({
      id: author.id,
      name: author.name || '',
      role: author.role || '',
      avatar: author.avatar || '',
      url: author.url || 'https://sumestawsome.xyz',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData({
      id: '',
      name: '',
      role: '',
      avatar: '',
      url: 'https://sumestawsome.xyz',
    });
  };

  const handleConfirmDeleteAuthor = async () => {
    if (!deleteTarget) return;
    const { id, name } = deleteTarget;
    setDeleting(true);
    try {
      await deleteDoc(doc(db, 'authors', id));
      setAuthors((prev) => prev.filter((a) => a.id !== id));
      if (editingId === id) {
        handleCancelEdit();
      }
      toast.success('Profil Dihapus', `Profil "${name || id}" berhasil dihapus.`);
      setDeleteTarget(null);
    } catch (err) {
      console.error('Gagal menghapus penulis:', err);
      toast.danger('Gagal Menghapus Penulis', err.message);
    } finally {
      setDeleting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      toast.warning('Validasi', 'Nama penulis wajib diisi.');
      return;
    }

    const docId = editingId || slugify(formData.id || formData.name);
    if (!docId) {
      toast.warning('Validasi', 'ID atau Slug profil tidak valid.');
      return;
    }

    setSaving(true);
    try {
      const nowIso = new Date().toISOString();
      const payload = {
        id: docId,
        name: formData.name.trim(),
        role: formData.role.trim(),
        avatar:
          formData.avatar.trim() ||
          `https://ui-avatars.com/api/?name=${encodeURIComponent(
            formData.name.trim()
          )}&background=2563eb&color=fff&bold=true`,
        url: formData.url.trim() || 'https://sumestawsome.xyz',
        updatedAt: nowIso,
      };

      await setDoc(doc(db, 'authors', docId), payload, { merge: true });

      toast.success(
        editingId ? 'Profil Diperbarui' : 'Profil Ditambahkan',
        editingId
          ? 'Profil penulis berhasil diperbarui.'
          : 'Profil penulis baru berhasil ditambahkan.'
      );

      handleCancelEdit();
      await fetchAuthors();
    } catch (err) {
      console.error('Gagal menyimpan profil penulis:', err);
      toast.danger('Gagal Menyimpan', err.message);
    } finally {
      setSaving(false);
    }
  };

  const previewAvatarUrl =
    formData.avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      formData.name || 'User'
    )}&background=2563eb&color=fff&bold=true`;

  return (
    <AdminLayout currentAdminView="authors" onNavigate={onNavigate}>
      {/* Top Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Users className="w-5 h-5 text-semesta" />
            <Heading as="h1" className="text-xl sm:text-2xl">
              Kelola Profil Penulis
            </Heading>
          </div>
          <Text variant="mono" className="text-zinc-400">
            Daftar profil resmi untuk atribut artikel blog yang tersimpan di Firestore.
          </Text>
        </div>

        <Button
          variant="ghost"
          size="sm"
          disabled={loading}
          leftIcon={<RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />}
          onClick={fetchAuthors}
          className="font-mono border border-zinc-800 bg-zinc-900 self-start sm:self-auto"
        >
          Segarkan Data
        </Button>
      </div>

      {errorMessage ? (
        <Alert variant="danger" className="mb-6 font-mono text-xs" onClose={() => setErrorMessage(null)}>
          {errorMessage}
        </Alert>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Tambah / Edit Penulis (5 Kolom) */}
        <Card className="lg:col-span-5">
          <CardHeader className="flex items-center justify-between">
            <CardTitle className="text-xs font-mono uppercase tracking-wider text-semesta flex items-center gap-2">
              <UserCheck className="w-4 h-4" />
              <span>{editingId ? 'Edit Profil Penulis' : 'Tambah Profil Penulis'}</span>
            </CardTitle>
            {editingId ? (
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<X className="w-3.5 h-3.5" />}
                onClick={handleCancelEdit}
                className="font-mono text-xs"
              >
                Batal
              </Button>
            ) : null}
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <FormField
                label="ID Dokumen (Slug)"
                hint={
                  editingId
                    ? 'ID dokumen tidak dapat diubah saat mode edit.'
                    : 'Jika dikosongkan, ID dibuat otomatis dari nama penulis.'
                }
              >
                <Input
                  disabled={Boolean(editingId)}
                  value={formData.id}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      id: slugify(e.target.value),
                    }))
                  }
                  placeholder={slugify(formData.name) || 'contoh: agus'}
                  className="font-mono text-xs"
                />
              </FormField>

              <FormField label="Nama Lengkap" required>
                <Input
                  required
                  value={formData.name}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFormData((prev) => ({
                      ...prev,
                      name: val,
                      id: editingId ? prev.id : prev.id || slugify(val),
                    }));
                  }}
                  placeholder="Putu Agus Sumerta Yasa"
                  className="font-mono text-xs"
                />
              </FormField>

              <FormField label="Peran / Bio Ringkas">
                <Input
                  value={formData.role}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      role: e.target.value,
                    }))
                  }
                  placeholder="Frontend Developer & Graphic Designer"
                  className="font-mono text-xs"
                />
              </FormField>

              <FormField label="URL Portofolio / Profil">
                <Input
                  type="url"
                  value={formData.url}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      url: e.target.value,
                    }))
                  }
                  placeholder="https://sumestawsome.xyz"
                  className="font-mono text-xs"
                />
              </FormField>

              <FormField label="Foto Profil (Avatar)">
                <div className="space-y-3">
                  <FileDropzone
                    accept="image/*"
                    disabled={uploadingAvatar}
                    onChange={(file) => {
                      if (file) handleAvatarFileChange(file);
                    }}
                    label={uploadingAvatar ? 'Mengunggah foto...' : 'Unggah foto avatar penulis'}
                    hint="Mendukung PNG, JPG, WebP"
                  />

                  <Input
                    type="url"
                    value={formData.avatar}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        avatar: e.target.value,
                      }))
                    }
                    placeholder="https://ui-avatars.com/... atau URL CDN"
                    className="font-mono text-xs"
                  />

                  {/* Pratinjau Avatar Langsung */}
                  <div className="flex items-center gap-3 p-2.5 bg-zinc-950 border border-zinc-800 rounded-none">
                    <Avatar src={previewAvatarUrl} name={formData.name || 'User'} size="md" />
                    <div className="min-w-0 flex-1 font-mono">
                      <div className="text-xs text-zinc-300 font-semibold truncate">
                        {formData.name || 'Nama Penulis'}
                      </div>
                      <div className="text-[10px] text-zinc-500 truncate">
                        {formData.role || 'Bio/Peran'}
                      </div>
                    </div>
                    {uploadingAvatar ? <Loader2 className="w-4 h-4 animate-spin text-semesta" /> : null}
                  </div>
                </div>
              </FormField>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  loading={saving}
                  leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
                  className="font-mono text-xs"
                >
                  {saving
                    ? 'Menyimpan ke Firestore...'
                    : editingId
                      ? 'Simpan Perubahan'
                      : 'Tambah Penulis'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Daftar Kartu Penulis (7 Kolom) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300">
              Daftar Penulis Terdaftar ({authors.length})
            </h2>
          </div>

          {loading ? (
            <Card>
              <CardContent className="space-y-3 py-6">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
              </CardContent>
            </Card>
          ) : authors.length === 0 ? (
            <EmptyState
              icon={<Users className="w-6 h-6" />}
              title="Belum Ada Penulis"
              description="Belum ada data penulis di koleksi Firestore authors."
            />
          ) : (
            <div className="space-y-3">
              {authors.map((author) => (
                <Card
                  key={author.id}
                  className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                    editingId === author.id
                      ? 'border-semesta bg-semesta/5'
                      : 'hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Avatar src={author.avatar} name={author.name} size="lg" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm text-white truncate font-sans">
                          {author.name}
                        </span>
                        <Badge variant="neutral" size="sm">
                          {author.id}
                        </Badge>
                      </div>
                      <p className="text-xs text-zinc-400 truncate mt-0.5 font-sans">
                        {author.role || 'Tidak ada peran'}
                      </p>
                      {author.url ? (
                        <a
                          href={author.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-semesta hover:underline mt-1"
                        >
                          <span>{author.url}</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto flex-shrink-0">
                    <IconButton
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditClick(author)}
                      ariaLabel="Edit Penulis"
                      title="Edit Penulis"
                      className="bg-zinc-950 border border-zinc-800 hover:border-zinc-700"
                      icon={<Edit className="w-3.5 h-3.5" />}
                    />
                    <IconButton
                      variant="danger"
                      size="sm"
                      onClick={() => setDeleteTarget(author)}
                      ariaLabel="Hapus Penulis"
                      title="Hapus Penulis"
                      icon={<Trash2 className="w-3.5 h-3.5" />}
                    />
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ConfirmDialog Hapus Penulis */}
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDeleteAuthor}
        loading={deleting}
        title="Hapus Profil Penulis?"
        description={`Yakin ingin menghapus profil penulis "${deleteTarget?.name || deleteTarget?.id || ''}"?`}
        confirmLabel="Ya, Hapus Penulis"
        cancelLabel="Batal"
        variant="danger"
      />
    </AdminLayout>
  );
}
