import { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../../lib/firebase';
import { uploadBlogImage } from '../../lib/uploader';
import AdminLayout from '../../components/admin/AdminLayout';
import {
  Save,
  ArrowLeft,
  Image as ImageIcon,
  Loader2,
  Zap,
  FileJson,
  FolderGit2,
  Star,
} from 'lucide-react';
import { slugify } from '../../utils/slugify';
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  FileDropzone,
  FormField,
  Heading,
  IconButton,
  Input,
  Modal,
  Select,
  Skeleton,
  Switch,
  Text,
  Textarea,
  useToast,
} from '@/components/ui';

const CATEGORIES = [
  { value: 'Web Development', label: 'Web Development' },
  { value: 'Desain Grafis', label: 'Desain Grafis' },
  { value: 'Multimedia', label: 'Multimedia' },
  { value: 'UI/UX Design', label: 'UI/UX Design' },
];

export default function AdminKaryaEditor({ slug: initialSlug, onNavigate = () => {} }) {
  const isEditMode = Boolean(initialSlug);
  const toast = useToast();

  const [loadingProject, setLoadingProject] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [autoSlug, setAutoSlug] = useState(!isEditMode);

  // Modal Impor JSON Cepat
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [jsonInput, setJsonInput] = useState('');
  const [jsonError, setJsonError] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'Web Development',
    badge: '',
    excerpt: '',
    coverImage: '',
    tags: '',
    demoUrl: '',
    projectUrl: '',
    repoUrl: '',
    isFeatured: false,
    featuredLabel: '',
    order: 1,
  });

  // Jika Edit Mode, muat data dari Firestore
  useEffect(() => {
    if (!isEditMode) return;

    async function loadProject() {
      setLoadingProject(true);
      setErrorMessage(null);

      if (!isFirebaseConfigured || !db) {
        setErrorMessage('Firebase belum terhubung.');
        setLoadingProject(false);
        return;
      }

      try {
        const docRef = doc(db, 'projects', initialSlug);
        const snap = await getDoc(docRef);

        if (!snap.exists()) {
          setErrorMessage(`Karya dengan slug "${initialSlug}" tidak ditemukan di Firestore.`);
          toast.danger('Karya tidak ditemukan');
          return;
        }

        const data = snap.data();
        setFormData({
          title: data.title || '',
          slug: data.slug || initialSlug,
          category: data.category || 'Web Development',
          badge: data.badge || '',
          excerpt: data.excerpt || data.description || '',
          coverImage: data.coverImage || data.thumbnail || '',
          tags: Array.isArray(data.tags)
            ? data.tags.join(', ')
            : Array.isArray(data.tools)
              ? data.tools.join(', ')
              : data.tags || '',
          demoUrl: data.demoUrl || data.link || '',
          projectUrl: data.projectUrl || data.demoUrl || data.link || '',
          repoUrl: data.repoUrl || '',
          isFeatured: Boolean(data.isFeatured),
          featuredLabel: data.featuredLabel || '',
          order: Number(data.order) || 1,
        });
        setAutoSlug(false);
      } catch (err) {
        console.error('Gagal memuat karya:', err);
        setErrorMessage('Gagal memuat data karya: ' + err.message);
        toast.danger('Gagal Memuat Data Karya', err.message);
      } finally {
        setLoadingProject(false);
      }
    }

    loadProject();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSlug, isEditMode]);

  // Handler auto-generate slug saat mengetik judul
  const handleTitleChange = (e) => {
    const val = e.target.value;
    setFormData((prev) => ({
      ...prev,
      title: val,
      slug: autoSlug ? slugify(val) : prev.slug,
    }));
  };

  // Upload Cover Image via 2-stage uploader (Cloudinary -> Rumahweb CDN)
  const handleCoverUpload = async (fileOrEvent) => {
    const file = fileOrEvent?.target ? fileOrEvent.target.files?.[0] : fileOrEvent;
    if (!file) return;

    setUploadingCover(true);
    setErrorMessage(null);
    try {
      const projectSlug = formData.slug || slugify(formData.title) || 'karya';
      const finalUrl = await uploadBlogImage(file, `${projectSlug}-cover`);
      setFormData((prev) => ({
        ...prev,
        coverImage: finalUrl,
      }));
      toast.success('Gambar Cover Diunggah', 'Cover berhasil disimpan ke Rumahweb CDN.');
    } catch (err) {
      console.error('Gagal upload cover karya:', err);
      setErrorMessage(`Gagal mengunggah cover image: ${err.message}`);
      toast.danger('Gagal Upload Cover', err.message);
    } finally {
      setUploadingCover(false);
    }
  };

  // Handler Impor Cepat dari JSON
  const handleApplyJsonImport = () => {
    setJsonError(null);
    const trimmed = jsonInput.trim();
    if (!trimmed) {
      setJsonError('Silakan tempelkan teks JSON karya terlebih dahulu.');
      return;
    }

    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch (err) {
      setJsonError(`Format JSON tidak valid: ${err.message}`);
      return;
    }

    const item = Array.isArray(parsed) ? parsed[0] : parsed;
    if (!item || typeof item !== 'object') {
      setJsonError('Data JSON harus berupa objek karya.');
      return;
    }

    const title = item.title || item.rawTitle || '';
    const targetSlug = item.slug || item.id || slugify(title);
    const category = item.category || 'Web Development';
    const badge = item.badge || '';
    const excerpt = item.excerpt || item.description || item.desc || item.rawSummary || '';
    const incomingCover = item.coverImage || item.thumbnail || item.image || '';

    let tags = '';
    if (Array.isArray(item.tags)) {
      tags = item.tags.join(', ');
    } else if (Array.isArray(item.tools)) {
      tags = item.tools.join(', ');
    } else if (typeof item.tags === 'string') {
      tags = item.tags;
    }

    const demoUrl = item.demoUrl || item.link || item.url || '';
    const projectUrl = item.projectUrl || item.link || item.url || '';
    const repoUrl = item.repoUrl || '';
    const isFeatured = Boolean(item.isFeatured);
    const featuredLabel = item.featuredLabel || '';
    const order = Number(item.order) || 1;

    setFormData((prev) => ({
      ...prev,
      title: title || prev.title,
      slug: targetSlug || prev.slug,
      category,
      badge: badge || prev.badge,
      excerpt: excerpt || prev.excerpt,
      tags: tags || prev.tags,
      demoUrl: demoUrl || prev.demoUrl,
      projectUrl: projectUrl || prev.projectUrl,
      repoUrl: repoUrl || prev.repoUrl,
      isFeatured: isFeatured !== undefined ? isFeatured : prev.isFeatured,
      featuredLabel: featuredLabel || prev.featuredLabel || '',
      order: order || prev.order,
      coverImage: incomingCover || prev.coverImage,
    }));

    setAutoSlug(false);
    setImportModalOpen(false);
    setJsonInput('');
    setJsonError(null);
    toast.success('Data Karya Dimuat', 'Data berhasil diterapkan ke formulir.');
  };

  // Simpan data karya ke Firestore
  const handleSave = async (e) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!formData.title.trim()) {
      toast.warning('Validasi', 'Judul karya wajib diisi.');
      return;
    }

    const finalSlug = (formData.slug || slugify(formData.title)).trim();
    if (!finalSlug) {
      toast.warning('Validasi', 'Slug URL wajib diisi.');
      return;
    }

    if (!formData.coverImage.trim()) {
      toast.warning('Validasi', 'URL gambar cover wajib diisi atau diunggah.');
      return;
    }

    const tagsArray = formData.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    setSaving(true);

    try {
      const payload = {
        id: finalSlug,
        slug: finalSlug,
        title: formData.title.trim(),
        category: formData.category,
        badge: formData.badge.trim(),
        excerpt: formData.excerpt.trim(),
        description: formData.excerpt.trim(),
        coverImage: formData.coverImage.trim(),
        tags: tagsArray,
        demoUrl: formData.demoUrl.trim(),
        projectUrl: formData.projectUrl.trim() || formData.demoUrl.trim(),
        repoUrl: formData.repoUrl.trim(),
        isFeatured: Boolean(formData.isFeatured),
        featuredLabel: formData.isFeatured ? (formData.featuredLabel?.trim() || '') : '',
        order: Number(formData.order) || 99,
        updatedAt: new Date().toISOString(),
      };

      if (!isEditMode) {
        payload.createdAt = new Date().toISOString();
      }

      const docRef = doc(db, 'projects', finalSlug);
      await setDoc(docRef, payload, { merge: true });

      toast.success(
        isEditMode ? 'Karya Diperbarui' : 'Karya Ditambahkan',
        isEditMode
          ? `Karya "${payload.title}" berhasil diperbarui.`
          : `Karya "${payload.title}" berhasil ditambahkan ke portofolio.`
      );

      setTimeout(() => {
        onNavigate('admin-karya');
      }, 700);
    } catch (err) {
      console.error('Gagal menyimpan karya:', err);
      setErrorMessage(`Gagal menyimpan karya ke database: ${err.message}`);
      toast.danger('Gagal Menyimpan Karya', err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout currentAdminView="karya-editor" onNavigate={onNavigate}>
      {/* Top Header & Navigation */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
        <div className="flex items-center gap-3">
          <IconButton
            variant="ghost"
            size="sm"
            onClick={() => onNavigate('admin-karya')}
            ariaLabel="Kembali ke Daftar Karya"
            title="Kembali ke Daftar Karya"
            className="bg-zinc-900 border border-zinc-800 hover:border-zinc-700"
            icon={<ArrowLeft className="w-4 h-4" />}
          />
          <div>
            <Heading as="h1" className="text-xl sm:text-2xl flex items-center gap-2">
              <FolderGit2 className="w-5 h-5 text-semesta" />
              <span>{isEditMode ? 'Edit Karya Portofolio' : 'Tambah Karya Baru'}</span>
            </Heading>
            <Text variant="mono" className="text-zinc-500 text-xs">
              {isEditMode ? `ID Dokumen: ${initialSlug}` : 'Buat dan rilis karya baru ke katalog publik'}
            </Text>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<FileJson className="w-3.5 h-3.5 text-semesta" />}
            onClick={() => setImportModalOpen(true)}
            className="font-mono"
          >
            Impor dari JSON
          </Button>

          <Button
            variant="primary"
            size="sm"
            loading={saving}
            disabled={loadingProject}
            leftIcon={<Save className="w-4 h-4" />}
            onClick={handleSave}
            className="font-mono"
          >
            {saving ? 'Menyimpan...' : 'Simpan Karya'}
          </Button>
        </div>
      </div>

      {/* Error Banner */}
      {errorMessage ? (
        <Alert variant="danger" className="mb-6 font-mono text-xs" onClose={() => setErrorMessage(null)}>
          {errorMessage}
        </Alert>
      ) : null}

      {loadingProject ? (
        <Card>
          <CardContent className="space-y-4 py-10">
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-28 w-full" />
          </CardContent>
        </Card>
      ) : (
        <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Kolom Kiri: Data Utama */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardContent className="space-y-4">
                <FormField label="Judul Karya" htmlFor="karya-title" required>
                  <Input
                    id="karya-title"
                    required
                    value={formData.title}
                    onChange={handleTitleChange}
                    placeholder="Contoh: Website E-Commerce TokoSaya"
                  />
                </FormField>

                {/* Slug URL */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="karya-slug"
                      className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-200"
                    >
                      Slug URL (Document ID) <span className="text-red-500">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setAutoSlug(!autoSlug)}
                      className="text-[11px] font-mono text-semesta hover:underline cursor-pointer"
                    >
                      {autoSlug ? 'Kunci Slug' : 'Otomatis dari Judul'}
                    </button>
                  </div>
                  <div className="flex items-center bg-zinc-950 border border-zinc-800 px-3 h-10 text-xs font-mono text-zinc-400 rounded-none">
                    <span className="text-zinc-600 mr-1">projects/</span>
                    <input
                      id="karya-slug"
                      type="text"
                      required
                      disabled={autoSlug}
                      value={formData.slug}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, slug: slugify(e.target.value) }))
                      }
                      placeholder="website-e-commerce-tokosaya"
                      className="bg-transparent text-white w-full outline-none disabled:opacity-75"
                    />
                  </div>
                </div>

                <FormField label="Deskripsi / Excerpt Ringkas" htmlFor="karya-excerpt" required>
                  <Textarea
                    id="karya-excerpt"
                    required
                    rows={4}
                    value={formData.excerpt}
                    onChange={(e) => setFormData((prev) => ({ ...prev, excerpt: e.target.value }))}
                    placeholder="Deskripsikan fitur utama, tantangan, atau pencapaian dari proyek ini..."
                    className="text-xs sm:text-sm"
                  />
                </FormField>
              </CardContent>
            </Card>

            {/* Link & Teknologi */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Tautan &amp; Teknologi
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="URL Live Demo (Opsional)">
                    <Input
                      type="url"
                      value={formData.demoUrl}
                      onChange={(e) => setFormData((prev) => ({ ...prev, demoUrl: e.target.value }))}
                      placeholder="https://toko-saya.pages.dev"
                      className="font-mono text-xs"
                    />
                  </FormField>

                  <FormField label="URL Proyek / Repository (Opsional)">
                    <Input
                      type="url"
                      value={formData.projectUrl}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, projectUrl: e.target.value }))
                      }
                      placeholder="https://github.com/..."
                      className="font-mono text-xs"
                    />
                  </FormField>
                </div>

                <FormField label="Tech-Stack / Tools (Pisahkan dengan koma)">
                  <Input
                    value={formData.tags}
                    onChange={(e) => setFormData((prev) => ({ ...prev, tags: e.target.value }))}
                    placeholder="React, Tailwind CSS, Vite, Cloudflare Pages"
                    className="font-mono text-xs"
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {formData.tags
                      .split(',')
                      .map((t) => t.trim())
                      .filter(Boolean)
                      .map((tag, i) => (
                        <Badge key={i} variant="neutral" size="sm">
                          {tag}
                        </Badge>
                      ))}
                  </div>
                </FormField>
              </CardContent>
            </Card>
          </div>

          {/* Kolom Kanan: Pengaturan & Media */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Kategori &amp; Sorotan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField label="Kategori" required>
                  <Select
                    value={formData.category}
                    onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                    options={CATEGORIES}
                    className="font-mono text-xs"
                  />
                </FormField>

                <FormField label="Badge Label Singkat (Opsional)">
                  <Input
                    value={formData.badge}
                    onChange={(e) => setFormData((prev) => ({ ...prev, badge: e.target.value }))}
                    placeholder="Contoh: React + Cloudflare, Lomba Animasi"
                    className="font-mono text-xs"
                  />
                </FormField>

                <FormField
                  label="Urutan Tampilan (Order)"
                  hint="Angka lebih kecil akan tampil lebih awal di galeri."
                >
                  <Input
                    type="number"
                    min="1"
                    max="999"
                    value={formData.order}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, order: Number(e.target.value) || 1 }))
                    }
                    className="font-mono text-xs"
                  />
                </FormField>

                {/* Switch Featured */}
                <div className="pt-3 border-t border-zinc-800 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <Switch
                      id="karya-featured"
                      checked={formData.isFeatured}
                      onChange={(checked) =>
                        setFormData((prev) => ({ ...prev, isFeatured: checked }))
                      }
                      label={
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-white">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                          <span>Jadikan Karya Terpilih (Featured)</span>
                        </span>
                      }
                      description='Karya ini akan langsung ditampilkan di bagian "Portfolio Showcase" pada halaman Beranda utama.'
                    />
                  </div>

                  {formData.isFeatured ? (
                    <FormField
                      label="Teks Label Bintang"
                      hint='Jika dikosongkan, label bawaan yang tampil adalah "Terpilih".'
                      className="pl-2"
                    >
                      <Input
                        value={formData.featuredLabel}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, featuredLabel: e.target.value }))
                        }
                        placeholder="Terpilih (opsional, misal: Teratas, Unggulan, Juara)"
                        className="font-mono text-xs"
                      />
                    </FormField>
                  ) : null}
                </div>
              </CardContent>
            </Card>

            {/* Cover Image Upload (Rumahweb CDN) */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Cover Image Proyek
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video w-full bg-zinc-950 border border-zinc-800 rounded-none overflow-hidden relative flex items-center justify-center">
                  {formData.coverImage ? (
                    <img
                      src={formData.coverImage}
                      alt="Cover preview"
                      className="w-full h-full object-cover rounded-none"
                    />
                  ) : (
                    <div className="text-center p-4">
                      <ImageIcon className="w-8 h-8 text-zinc-700 mx-auto mb-2" />
                      <span className="text-[11px] font-mono text-zinc-500 block">
                        Belum ada gambar cover
                      </span>
                    </div>
                  )}
                  {uploadingCover ? (
                    <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center text-white text-xs font-mono gap-2">
                      <Loader2 className="w-6 h-6 animate-spin text-semesta" />
                      <span>Mengunggah ke Rumahweb CDN...</span>
                    </div>
                  ) : null}
                </div>

                <FileDropzone
                  accept="image/*"
                  disabled={uploadingCover}
                  onChange={(file) => {
                    if (file) handleCoverUpload(file);
                  }}
                  label={uploadingCover ? 'Sedang mengunggah...' : 'Unggah Gambar via CDN'}
                  hint="Mendukung PNG, JPG, WebP"
                />

                <FormField label="Atau masukkan URL gambar langsung">
                  <Input
                    type="url"
                    value={formData.coverImage}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, coverImage: e.target.value }))
                    }
                    placeholder="https://res.cloudinary.com/... atau https://cdn.sumestawsome.xyz/..."
                    className="font-mono text-xs"
                  />
                </FormField>
              </CardContent>
            </Card>
          </div>
        </form>
      )}

      {/* Modal Impor JSON Cepat */}
      <Modal
        isOpen={importModalOpen}
        onClose={() => setImportModalOpen(false)}
        title="Impor Cepat Data Karya dari JSON"
        size="lg"
        footer={
          <>
            <Button
              variant="ghost"
              onClick={() => setImportModalOpen(false)}
              className="font-mono border border-zinc-700"
            >
              Batal
            </Button>
            <Button
              variant="primary"
              leftIcon={<Zap className="w-3.5 h-3.5" />}
              onClick={handleApplyJsonImport}
              className="font-mono"
            >
              Terapkan ke Form
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Text variant="mono" className="text-zinc-400 text-xs">
            Tempelkan cuplikan raw JSON objek karya (misalnya dari karya.json atau dokumen Firestore). Field seperti judul, slug, kategori, badge, deskripsi, dan tags akan otomatis terpetakan ke formulir.
          </Text>

          <Textarea
            rows={8}
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder='{\n  "title": "Website Baru",\n  "category": "Web Development",\n  "badge": "React + Vite",\n  "desc": "Ringkasan proyek...",\n  "tools": ["React", "Tailwind"]\n}'
            className="font-mono text-xs"
          />

          {jsonError ? (
            <Alert variant="danger" className="font-mono text-xs">
              {jsonError}
            </Alert>
          ) : null}
        </div>
      </Modal>
    </AdminLayout>
  );
}
