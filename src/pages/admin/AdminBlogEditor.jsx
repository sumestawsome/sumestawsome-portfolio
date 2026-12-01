import { useState, useEffect } from 'react';
import { doc, getDoc, setDoc, collection, getDocs } from 'firebase/firestore';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { db, isFirebaseConfigured } from '../../lib/firebase';
import { uploadBlogImage } from '../../lib/uploader';
import AdminLayout from '../../components/admin/AdminLayout';
import CodeBlock from '../../components/blog/CodeBlock';
import {
  Save,
  ArrowLeft,
  Image as ImageIcon,
  Eye,
  FileCode,
  Loader2,
  Sparkles,
  Zap,
  User,
  Plus,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { slugify } from '../../utils/slugify';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Checkbox,
  FileDropzone,
  FormField,
  Heading,
  Input,
  Modal,
  Select,
  Skeleton,
  Switch,
  Tabs,
  Text,
  Textarea,
  useToast,
} from '@/components/ui';

const DEFAULT_AUTHOR = {
  name: 'Admin Sumesta',
  role: 'Full-stack developer & tech enthusiast.',
  avatar: 'https://ui-avatars.com/api/?name=Admin+Sumesta&background=0f172a&color=fff&bold=true',
  url: 'https://sumestawsome.xyz',
};

const BLOG_CATEGORIES = [
  { value: 'Frontend', label: 'Frontend' },
  { value: 'Backend', label: 'Backend' },
  { value: 'Database', label: 'Database' },
  { value: 'Fullstack & AI', label: 'Fullstack & AI' },
  { value: 'DevOps & Deployment', label: 'DevOps & Deployment' },
  { value: 'Tutorial & Fundamental', label: 'Tutorial & Fundamental' },
];

const STATUS_OPTIONS = [
  { value: 'published', label: 'Published (Tayang Publik)' },
  { value: 'draft', label: 'Draft (Disimpan Sementara)' },
];

export default function AdminBlogEditor({ slug: initialSlug, onNavigate = () => {} }) {
  const isEditMode = Boolean(initialSlug);
  const toast = useToast();

  const [loadingPost, setLoadingPost] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Modal Impor JSON
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [jsonInput, setJsonInput] = useState('');
  const [jsonError, setJsonError] = useState(null);

  // State Profil Penulis Dinamis dari Firestore
  const [authors, setAuthors] = useState([]);
  const [selectedAuthorId, setSelectedAuthorId] = useState('admin');
  const [authorSettingsOpen, setAuthorSettingsOpen] = useState(false);

  // Mode editor: 'write' vs 'preview'
  const [editorTab, setEditorTab] = useState('write');
  const [autoSlug, setAutoSlug] = useState(!isEditMode);

  // Form states
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    category: 'Frontend',
    tags: 'Vercel, Next.js, GitHub, Web Development',
    readingTime: 5,
    status: 'published',
    isFeatured: false,
    content: '',
    coverImage: {
      url: '',
      alt: '',
      width: 1200,
      height: 630,
    },
    author: {
      name: DEFAULT_AUTHOR.name,
      avatar: DEFAULT_AUTHOR.avatar,
      bio: DEFAULT_AUTHOR.role,
      url: DEFAULT_AUTHOR.url,
    },
    authorRole: DEFAULT_AUTHOR.role,
    authorAvatar: DEFAULT_AUTHOR.avatar,
    seo: {
      metaTitle: '',
      metaDescription: '',
      keywords: '',
      canonicalUrl: '',
      ogType: 'article',
      noIndex: false,
    },
  });

  // Load existing post if editing
  useEffect(() => {
    async function loadExistingPost() {
      if (!isEditMode || !initialSlug) return;
      setLoadingPost(true);
      try {
        const docRef = doc(db, 'posts', initialSlug);
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          const data = snap.data();
          setFormData({
            ...data,
            slug: data.slug || initialSlug,
            tags: Array.isArray(data.tags) ? data.tags.join(', ') : data.tags || '',
            seo: {
              ...data.seo,
              keywords: Array.isArray(data.seo?.keywords)
                ? data.seo.keywords.join(', ')
                : data.seo?.keywords || '',
            },
          });
          const loadedAuthorName =
            data.author?.name || (typeof data.author === 'string' ? data.author : '');
          const matched = authors.find(
            (a) => a.name?.toLowerCase() === loadedAuthorName.toLowerCase()
          );
          if (matched) {
            setSelectedAuthorId(matched.id);
          } else if (loadedAuthorName) {
            setSelectedAuthorId('custom');
          }
          setAutoSlug(false);
        } else {
          setErrorMessage(`Artikel dengan slug "${initialSlug}" tidak ditemukan di database.`);
        }
      } catch (err) {
        console.error('Gagal mengambil data artikel:', err);
        setErrorMessage('Gagal memuat artikel: ' + err.message);
      } finally {
        setLoadingPost(false);
      }
    }

    loadExistingPost();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEditMode, initialSlug]);

  // Ambil daftar penulis secara real-time dari Firestore koleksi 'authors'
  useEffect(() => {
    async function fetchAuthors() {
      if (!isFirebaseConfigured || !db) return;
      try {
        const snap = await getDocs(collection(db, 'authors'));
        const list = snap.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));
        setAuthors(list);
      } catch (err) {
        console.error('Gagal mengambil daftar authors:', err);
      }
    }
    fetchAuthors();
  }, []);

  // Sinkronisasi otomatis profil awal saat daftar authors berhasil dimuat
  useEffect(() => {
    if (authors.length === 0) return;
    Promise.resolve().then(() => {
      if (!isEditMode) {
        const defaultMatched = authors.find((a) => a.id === 'admin') || authors[0];
        if (defaultMatched) {
          setSelectedAuthorId(defaultMatched.id);
          setFormData((prev) => ({
            ...prev,
            author: {
              name: defaultMatched.name,
              bio: defaultMatched.role || defaultMatched.bio || '',
              avatar: defaultMatched.avatar || '',
              url: defaultMatched.url || 'https://sumestawsome.xyz',
            },
            authorRole: defaultMatched.role || defaultMatched.bio || '',
            authorAvatar: defaultMatched.avatar || '',
          }));
        }
      } else {
        const currentAuthorName =
          formData.author?.name || (typeof formData.author === 'string' ? formData.author : '');
        const matched = authors.find(
          (a) => a.name?.toLowerCase() === currentAuthorName.toLowerCase()
        );
        if (matched) {
          setSelectedAuthorId(matched.id);
        }
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authors]);

  // Handle Author Selection dari Firestore
  const handleAuthorSelect = (authorId) => {
    setSelectedAuthorId(authorId);
    if (authorId === 'custom') {
      setAuthorSettingsOpen(true);
      return;
    }
    const matched = authors.find((a) => a.id === authorId);
    if (matched) {
      setFormData((prev) => ({
        ...prev,
        author: {
          name: matched.name,
          bio: matched.role || matched.bio || '',
          avatar: matched.avatar || '',
          url: matched.url || 'https://sumestawsome.xyz',
        },
        authorRole: matched.role || matched.bio || '',
        authorAvatar: matched.avatar || '',
      }));
    }
  };

  // Handle title change & auto-generate slug
  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    setFormData((prev) => ({
      ...prev,
      title: newTitle,
      slug: autoSlug ? slugify(newTitle) : prev.slug,
      seo: {
        ...prev.seo,
        metaTitle: prev.seo.metaTitle || newTitle,
      },
    }));
  };

  // Auto calculate reading time based on content
  const handleContentChange = (e) => {
    const newContent = e.target.value;
    const words = newContent.trim().split(/\s+/).filter(Boolean).length;
    const computedReadingTime = Math.max(1, Math.ceil(words / 200));

    setFormData((prev) => ({
      ...prev,
      content: newContent,
      readingTime: computedReadingTime,
    }));
  };

  // Handler Impor Cepat dari JSON
  const handleApplyJsonImport = () => {
    setJsonError(null);
    const trimmed = jsonInput.trim();
    if (!trimmed) {
      setJsonError('Silakan tempelkan teks JSON artikel terlebih dahulu.');
      return;
    }

    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch (err) {
      setJsonError(`Format JSON tidak valid: ${err.message}`);
      return;
    }

    const article = Array.isArray(parsed) ? parsed[0] : parsed;
    if (!article || typeof article !== 'object') {
      setJsonError('Data JSON harus berupa objek artikel.');
      return;
    }

    const title = article.title?.trim() || '';
    const targetSlug = article.slug?.trim() || slugify(title);
    const category = article.category?.trim() || formData.category || 'Frontend';

    let tags = '';
    if (Array.isArray(article.tags)) {
      tags = article.tags.join(', ');
    } else if (typeof article.tags === 'string') {
      tags = article.tags;
    } else {
      tags = formData.tags;
    }

    const excerpt = article.excerpt?.trim() || '';
    const content = article.content || '';

    let updatedCoverImage = { ...formData.coverImage };
    const incomingCoverUrl =
      typeof article.coverImage === 'string'
        ? article.coverImage
        : article.coverImage?.url;

    const isDummyUrl = (url) => {
      if (!url) return true;
      const lower = url.toLowerCase();
      return (
        lower.includes('placehold.co') ||
        lower.includes('placeholder') ||
        lower.includes('dummy') ||
        lower.includes('example.com')
      );
    };

    if (incomingCoverUrl && !isDummyUrl(incomingCoverUrl)) {
      updatedCoverImage = {
        url: incomingCoverUrl,
        alt: article.coverImage?.alt || title,
        width: Number(article.coverImage?.width) || 1200,
        height: Number(article.coverImage?.height) || 630,
      };
    } else if (article.coverImage?.alt) {
      updatedCoverImage.alt = article.coverImage.alt;
    }

    const words = content.trim().split(/\s+/).filter(Boolean).length;
    const computedReadingTime = Number(article.readingTime) || Math.max(1, Math.ceil(words / 200));

    setFormData((prev) => ({
      ...prev,
      title: title || prev.title,
      slug: targetSlug || prev.slug,
      category,
      tags,
      excerpt: excerpt || prev.excerpt,
      content: content || prev.content,
      readingTime: computedReadingTime || prev.readingTime || 5,
      status: article.status === 'draft' ? 'draft' : 'published',
      isFeatured: Boolean(article.isFeatured),
      coverImage: updatedCoverImage,
      author: {
        name:
          article.author?.name ||
          (typeof article.author === 'string' ? article.author : prev.author.name),
        avatar: article.author?.avatar || article.authorAvatar || prev.author.avatar,
        bio: article.author?.bio || article.authorRole || prev.author.bio,
        url: article.author?.url || prev.author.url,
      },
      seo: {
        metaTitle: article.seo?.metaTitle || title || prev.seo.metaTitle,
        metaDescription: article.seo?.metaDescription || excerpt || prev.seo.metaDescription,
        keywords: Array.isArray(article.seo?.keywords)
          ? article.seo.keywords.join(', ')
          : article.seo?.keywords || tags || prev.seo.keywords,
        canonicalUrl:
          article.seo?.canonicalUrl ||
          (targetSlug ? `https://sumestawsome.xyz/blog/${targetSlug}` : prev.seo.canonicalUrl),
        ogType: article.seo?.ogType || 'article',
        noIndex: Boolean(article.seo?.noIndex),
      },
    }));

    const importedAuthorName =
      article.author?.name || (typeof article.author === 'string' ? article.author : '');
    const matched = authors.find(
      (a) => a.name?.toLowerCase() === importedAuthorName.toLowerCase()
    );
    if (matched) {
      setSelectedAuthorId(matched.id);
    } else if (importedAuthorName) {
      setSelectedAuthorId('custom');
    }

    setAutoSlug(false);
    setImportModalOpen(false);
    setJsonInput('');
    setJsonError(null);
    toast.success('Data Artikel Dimuat', 'Field formulir berhasil terisi dari JSON.');
  };

  // Upload Cover Image via 2-stage uploader dengan penamaan ramah SEO
  const handleCoverUpload = async (fileOrEvent) => {
    const file = fileOrEvent?.target ? fileOrEvent.target.files?.[0] : fileOrEvent;
    if (!file) return;

    setUploadingCover(true);
    setErrorMessage(null);
    try {
      const coverSlug = formData.slug || slugify(formData.title) || 'blog-cover';
      const finalUrl = await uploadBlogImage(file, `${coverSlug}-cover`);
      setFormData((prev) => ({
        ...prev,
        coverImage: {
          ...prev.coverImage,
          url: finalUrl,
          alt: prev.coverImage.alt || prev.title,
        },
      }));
      toast.success('Cover Berhasil Diunggah', 'URL CDN otomatis diperbarui.');
    } catch (err) {
      console.error('Gagal upload cover:', err);
      setErrorMessage(`Gagal mengunggah cover image: ${err.message}`);
      toast.danger('Gagal Unggah Cover', err.message);
    } finally {
      setUploadingCover(false);
    }
  };

  // Upload Author Avatar via 2-stage uploader dengan penamaan ramah SEO
  const handleAvatarUpload = async (fileOrEvent) => {
    const file = fileOrEvent?.target ? fileOrEvent.target.files?.[0] : fileOrEvent;
    if (!file) return;

    setUploadingAvatar(true);
    setErrorMessage(null);
    try {
      const authorPrefix = formData.author?.name ? `avatar-${formData.author.name}` : 'avatar-author';
      const finalUrl = await uploadBlogImage(file, authorPrefix);
      setSelectedAuthorId('custom');
      setFormData((prev) => ({
        ...prev,
        author: {
          ...prev.author,
          avatar: finalUrl,
        },
        authorAvatar: finalUrl,
      }));
      toast.success('Avatar Penulis Diunggah');
    } catch (err) {
      console.error('Gagal upload avatar:', err);
      setErrorMessage(`Gagal mengunggah foto avatar: ${err.message}`);
      toast.danger('Gagal Unggah Avatar', err.message);
    } finally {
      setUploadingAvatar(false);
    }
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const targetSlug = slugify(formData.slug || formData.title);
    if (!formData.title.trim()) {
      setErrorMessage('Judul artikel wajib diisi.');
      toast.warning('Validasi', 'Judul artikel wajib diisi.');
      return;
    }
    if (!targetSlug) {
      setErrorMessage('Slug URL tidak valid.');
      toast.warning('Validasi', 'Slug URL tidak valid.');
      return;
    }
    if (!formData.content.trim()) {
      setErrorMessage('Konten Markdown artikel belum diisi.');
      toast.warning('Validasi', 'Konten Markdown artikel belum diisi.');
      return;
    }

    setSaving(true);
    try {
      const nowIso = new Date().toISOString();

      const tagsArray = formData.tags
        ? formData.tags.split(',').map((t) => t.trim()).filter(Boolean)
        : [];

      const keywordsArray = formData.seo?.keywords
        ? formData.seo.keywords.split(',').map((k) => k.trim()).filter(Boolean)
        : [];

      const payload = {
        title: formData.title.trim(),
        slug: targetSlug,
        excerpt: formData.excerpt.trim(),
        category: formData.category,
        tags: tagsArray,
        readingTime: Number(formData.readingTime) || 5,
        status: formData.status,
        isFeatured: Boolean(formData.isFeatured),
        content: formData.content,
        coverImage: {
          url: formData.coverImage?.url || '',
          alt: formData.coverImage?.alt || formData.title,
          width: Number(formData.coverImage?.width) || 1200,
          height: Number(formData.coverImage?.height) || 630,
        },
        author: {
          name: formData.author?.name?.trim() || DEFAULT_AUTHOR.name,
          avatar: formData.author?.avatar?.trim() || DEFAULT_AUTHOR.avatar,
          bio: formData.author?.bio?.trim() || DEFAULT_AUTHOR.role,
          url: formData.author?.url?.trim() || DEFAULT_AUTHOR.url,
        },
        authorRole: formData.author?.bio?.trim() || formData.authorRole || DEFAULT_AUTHOR.role,
        authorAvatar: formData.author?.avatar?.trim() || formData.authorAvatar || DEFAULT_AUTHOR.avatar,
        seo: {
          metaTitle: formData.seo?.metaTitle || formData.title,
          metaDescription: formData.seo?.metaDescription || formData.excerpt,
          keywords: keywordsArray,
          canonicalUrl:
            formData.seo?.canonicalUrl || `https://sumestawsome.xyz/blog/${targetSlug}`,
          ogType: 'article',
          noIndex: Boolean(formData.seo?.noIndex),
        },
        updatedAt: nowIso,
        publishedAt: formData.publishedAt || nowIso,
        stats: formData.stats || { views: 0, likes: 0 },
      };

      const docRef = doc(db, 'posts', targetSlug);
      await setDoc(docRef, payload, { merge: true });

      setSuccessMessage('Artikel berhasil disimpan ke database!');
      toast.success('Artikel Tersimpan', payload.title);
      setTimeout(() => {
        onNavigate('admin-blog');
      }, 1000);
    } catch (err) {
      console.error('Gagal menyimpan artikel:', err);
      setErrorMessage('Gagal menyimpan artikel ke Firestore: ' + err.message);
      toast.danger('Gagal Menyimpan Artikel', err.message);
    } finally {
      setSaving(false);
    }
  };

  const authorOptions = [
    ...(authors.length > 0
      ? authors.map((a) => ({
          value: a.id,
          label: `${a.name}${a.role ? ` (${a.role})` : ''}`,
        }))
      : [{ value: 'admin', label: 'Admin Sumesta (Full-stack developer)' }]),
    { value: 'custom', label: 'Kustom (Isi Manual)' },
  ];

  return (
    <AdminLayout
      currentAdminView={isEditMode ? 'blog-edit' : 'blog-create'}
      onNavigate={onNavigate}
    >
      {/* Top Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
            onClick={() => onNavigate('admin-blog')}
            className="font-mono text-zinc-400 hover:text-white px-0 mb-2"
          >
            Kembali ke Daftar Artikel
          </Button>
          <Heading as="h1" className="text-2xl sm:text-3xl">
            {isEditMode ? `Edit Artikel: ${formData.title || initialSlug}` : 'Tulis Artikel Blog Baru'}
          </Heading>
        </div>

        <div className="flex items-center flex-wrap gap-2.5">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Zap className="w-3.5 h-3.5 text-amber-400" />}
            onClick={() => {
              setJsonError(null);
              setImportModalOpen(true);
            }}
            className="font-mono"
            title="Impor metadata & konten artikel dari berkas JSON"
          >
            Impor dari JSON
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate('admin-blog')}
            className="font-mono border border-zinc-700"
          >
            Batal
          </Button>

          <Button
            variant="primary"
            size="sm"
            loading={saving}
            disabled={loadingPost}
            leftIcon={<Save className="w-4 h-4" />}
            onClick={handleSubmit}
            className="font-mono"
          >
            {saving ? 'Menyimpan...' : 'Simpan Artikel'}
          </Button>
        </div>
      </div>

      {/* Notifications */}
      {errorMessage ? (
        <Alert variant="danger" className="mb-6 font-mono text-xs sm:text-sm" onClose={() => setErrorMessage(null)}>
          {errorMessage}
        </Alert>
      ) : null}

      {successMessage ? (
        <Alert variant="success" className="mb-6 font-mono text-xs sm:text-sm">
          {successMessage}
        </Alert>
      ) : null}

      {loadingPost ? (
        <Card>
          <CardContent className="space-y-4 py-10">
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-32 w-full" />
          </CardContent>
        </Card>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: Informasi Utama & Slug */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-mono uppercase tracking-wider text-semesta">
                1. Metadata Artikel &amp; URL
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <FormField label="Judul Artikel" htmlFor="blog-title" required>
                <Input
                  id="blog-title"
                  required
                  value={formData.title}
                  onChange={handleTitleChange}
                  placeholder="cth: Panduan Lengkap Cara Deploy Website ke Vercel"
                />
              </FormField>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-8 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="blog-slug"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-zinc-200"
                    >
                      Slug URL (SEO Friendly) <span className="text-red-500">*</span>
                    </label>
                    <Checkbox
                      id="blog-auto-slug"
                      checked={autoSlug}
                      onChange={(e) => setAutoSlug(e.target.checked)}
                      label="Otomatis dari judul"
                    />
                  </div>
                  <div className="flex items-center bg-zinc-950 border border-zinc-800 px-3 h-10 rounded-none">
                    <span className="text-zinc-500 font-mono text-xs select-none mr-1">/blog/</span>
                    <input
                      id="blog-slug"
                      type="text"
                      required
                      disabled={autoSlug}
                      value={formData.slug}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, slug: slugify(e.target.value) }))
                      }
                      className="bg-transparent text-purple-300 font-mono text-xs sm:text-sm w-full outline-none disabled:text-zinc-400"
                    />
                  </div>
                </div>

                <div className="sm:col-span-4">
                  <FormField label="Kategori" htmlFor="blog-category" required>
                    <Select
                      id="blog-category"
                      value={formData.category}
                      onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                      options={BLOG_CATEGORIES}
                      className="font-mono text-xs sm:text-sm"
                    />
                  </FormField>
                </div>
              </div>

              <FormField label="Ringkasan Singkat (Excerpt)" htmlFor="blog-excerpt" required>
                <Textarea
                  id="blog-excerpt"
                  rows={2}
                  required
                  value={formData.excerpt}
                  onChange={(e) => setFormData((prev) => ({ ...prev, excerpt: e.target.value }))}
                  placeholder="Ringkasan 1-2 kalimat untuk kartu blog dan meta description Google..."
                />
              </FormField>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 items-start">
                <FormField label="Tag Artikel (Pisahkan koma)" htmlFor="blog-tags">
                  <Input
                    id="blog-tags"
                    value={formData.tags}
                    onChange={(e) => setFormData((prev) => ({ ...prev, tags: e.target.value }))}
                    placeholder="Vercel, Next.js, CI/CD"
                    className="font-mono text-xs"
                  />
                </FormField>

                <FormField label="Status Publikasi" htmlFor="blog-status">
                  <Select
                    id="blog-status"
                    value={formData.status}
                    onChange={(e) => setFormData((prev) => ({ ...prev, status: e.target.value }))}
                    options={STATUS_OPTIONS}
                    className="font-mono text-xs"
                  />
                </FormField>

                <FormField label="Sorotan Unggulan" htmlFor="blog-featured">
                  <div className="bg-zinc-950 border border-zinc-800 px-3 py-2 rounded-none">
                    <Switch
                      id="blog-featured"
                      checked={formData.isFeatured}
                      onChange={(checked) =>
                        setFormData((prev) => ({ ...prev, isFeatured: checked }))
                      }
                      label="Tampilkan di Unggulan"
                    />
                  </div>
                </FormField>
              </div>
            </CardContent>
          </Card>

          {/* Section 2: Upload Gambar Cover */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-mono uppercase tracking-wider text-semesta flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                <span>2. Gambar Cover (WebP 1200x630 via Cloudinary &amp; CDN)</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* Preview Box */}
                <div className="md:col-span-5 border border-zinc-800 bg-zinc-950 aspect-[16/9] flex items-center justify-center relative overflow-hidden rounded-none">
                  {formData.coverImage?.url ? (
                    <img
                      src={formData.coverImage.url}
                      alt="Preview Cover"
                      className="w-full h-full object-cover rounded-none"
                    />
                  ) : (
                    <div className="text-center p-4 text-zinc-600 font-mono text-xs">
                      <ImageIcon className="w-8 h-8 mx-auto mb-2 text-zinc-700" />
                      <span>Belum ada gambar cover</span>
                    </div>
                  )}
                  {uploadingCover ? (
                    <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center gap-2 text-xs font-mono text-white">
                      <Loader2 className="w-6 h-6 animate-spin text-semesta" />
                      <span>Mengunggah ke CDN...</span>
                    </div>
                  ) : null}
                </div>

                {/* Upload Controls */}
                <div className="md:col-span-7 space-y-4">
                  <FormField label="Unggah Berkas Baru (Cloudinary ke Rumahweb CDN)">
                    <FileDropzone
                      accept="image/*"
                      disabled={uploadingCover}
                      onChange={(file) => {
                        if (file) handleCoverUpload(file);
                      }}
                      label={uploadingCover ? 'Sedang mengunggah gambar...' : 'Pilih atau seret gambar cover (PNG, JPG, WebP)'}
                      hint="Gambar otomatis dikonversi ke WebP dan disimpan di Rumahweb CDN."
                    />
                  </FormField>

                  <FormField label="Atau Masukkan URL Gambar Langsung" htmlFor="blog-cover-url">
                    <Input
                      id="blog-cover-url"
                      type="url"
                      value={formData.coverImage?.url || ''}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          coverImage: { ...prev.coverImage, url: e.target.value },
                        }))
                      }
                      placeholder="https://cdn.sumestawsome.xyz/uploads/..."
                      className="font-mono text-xs"
                    />
                  </FormField>

                  <FormField label="Teks Alternatif Gambar (Alt SEO)" htmlFor="blog-cover-alt">
                    <Input
                      id="blog-cover-alt"
                      value={formData.coverImage?.alt || ''}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          coverImage: { ...prev.coverImage, alt: e.target.value },
                        }))
                      }
                      placeholder="Deskripsi gambar untuk pembaca tuna netra & Google Image"
                    />
                  </FormField>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Section 3: Editor Konten Markdown & Live Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-mono uppercase tracking-wider text-semesta flex items-center gap-2">
                <FileCode className="w-4 h-4" />
                <span>3. Konten Artikel (Markdown)</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs
                activeTab={editorTab}
                onChange={setEditorTab}
                tabs={[
                  {
                    key: 'write',
                    label: 'Editor Tulis',
                    icon: <FileCode className="w-3.5 h-3.5" />,
                    content: (
                      <div>
                        <Textarea
                          rows={20}
                          required
                          value={formData.content}
                          onChange={handleContentChange}
                          placeholder="# Tulis artikel Anda di sini menggunakan format Markdown...&#10;&#10;## Subheading 1&#10;Isi paragraf artikel...&#10;&#10;```javascript&#10;console.log('Halo Sumestawsome!');&#10;```"
                          className="font-mono text-xs sm:text-sm leading-relaxed"
                        />
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] font-mono text-zinc-500 mt-2">
                          <span>
                            Mendukung sintaks CommonMark &amp; GitHub Flavored Markdown (GFM). Gunakan awalan &gt; untuk membuat kotak catatan.
                          </span>
                          <span>Estimasi baca: ~{formData.readingTime} menit</span>
                        </div>
                      </div>
                    ),
                  },
                  {
                    key: 'preview',
                    label: 'Live Preview',
                    icon: <Eye className="w-3.5 h-3.5" />,
                    content: (
                      <div className="bg-white text-zinc-900 p-6 sm:p-8 border border-zinc-300 rounded-none min-h-[450px] overflow-y-auto max-h-[700px]">
                        <div className="blog-content font-sans">
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                              h2: ({ children }) => (
                                <h2 className="text-2xl font-bold mt-8 mb-4 pb-2 border-b border-zinc-200 text-zinc-900">
                                  {children}
                                </h2>
                              ),
                              h3: ({ children }) => (
                                <h3 className="text-xl font-semibold mt-6 mb-3 text-zinc-900">{children}</h3>
                              ),
                              p: ({ children }) => (
                                <p className="text-base leading-relaxed text-zinc-700 mb-4">{children}</p>
                              ),
                              ul: ({ children }) => (
                                <ul className="list-disc pl-5 space-y-1.5 mb-4 marker:text-semesta">{children}</ul>
                              ),
                              ol: ({ children }) => (
                                <ol className="list-decimal pl-5 space-y-1.5 mb-4 marker:text-semesta">{children}</ol>
                              ),
                              pre: ({ children }) => <>{children}</>,
                              code: ({ inline, className, children, ...props }) => {
                                const match = /language-(\w+)/.exec(className || '');
                                const codeString = String(children).replace(/\n$/, '');
                                const isMultiLine = codeString.includes('\n');

                                if (!inline && (match || isMultiLine)) {
                                  return (
                                    <CodeBlock
                                      language={match ? match[1] : ''}
                                      code={codeString}
                                      {...props}
                                    />
                                  );
                                }

                                return (
                                  <code
                                    className="bg-zinc-200/75 text-zinc-900 font-mono font-normal text-[0.9em] px-1.5 py-0.5 rounded-none border-0 shadow-none break-words before:content-none after:content-none"
                                    {...props}
                                  >
                                    {children}
                                  </code>
                                );
                              },
                              a: ({ href, children }) => (
                                <a
                                  href={href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-semesta underline underline-offset-4 hover:opacity-80"
                                >
                                  {children}
                                </a>
                              ),
                              blockquote: ({ children }) => (
                                <blockquote className="rounded-none border-l-4 border-semesta bg-slate-100/90 px-4 py-3.5 my-6 text-sm text-zinc-700 not-italic font-normal before:content-none after:content-none shadow-none [&>p]:my-0 [&>p]:leading-relaxed">
                                  {children}
                                </blockquote>
                              ),
                            }}
                          >
                            {formData.content || '_Belum ada konten untuk dipratinjau._'}
                          </ReactMarkdown>
                        </div>
                      </div>
                    ),
                  },
                ]}
              />
            </CardContent>
          </Card>

          {/* Section 4: Info Penulis & Pengaturan SEO */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Penulis Box */}
            <Card>
              <CardHeader className="flex items-center justify-between">
                <CardTitle className="text-sm font-mono uppercase tracking-wider text-semesta flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>4. Profil Penulis</span>
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setAuthorSettingsOpen(!authorSettingsOpen)}
                  rightIcon={authorSettingsOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  className="font-mono text-xs"
                >
                  {authorSettingsOpen ? 'Tutup Pengaturan' : 'Kustomisasi Profil'}
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-zinc-200">
                      Pilih Profil Penulis
                    </label>
                    <button
                      type="button"
                      onClick={() => onNavigate('admin-authors')}
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-semesta hover:underline underline-offset-4 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Kelola Penulis</span>
                    </button>
                  </div>
                  <Select
                    value={selectedAuthorId}
                    onChange={(e) => handleAuthorSelect(e.target.value)}
                    options={authorOptions}
                    className="font-mono text-xs"
                  />
                </div>

                {/* Status Ringkas Penulis Otomatis */}
                <div className="flex items-center gap-3.5 bg-zinc-950 p-3 border border-zinc-800/80 rounded-none">
                  <Avatar
                    src={formData.author?.avatar || formData.authorAvatar}
                    name={formData.author?.name || DEFAULT_AUTHOR.name}
                    size="md"
                  />
                  <div className="min-w-0 flex-1 font-mono">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-white truncate">
                        {formData.author?.name || DEFAULT_AUTHOR.name}
                      </span>
                      <Badge variant="semesta" size="sm">
                        {selectedAuthorId === 'custom' ? 'Kustom' : 'Tersinkron'}
                      </Badge>
                    </div>
                    <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                      {formData.author?.bio || formData.authorRole || DEFAULT_AUTHOR.role}
                    </p>
                  </div>
                </div>

                {authorSettingsOpen ? (
                  <div className="space-y-4 pt-3 border-t border-zinc-800/60">
                    <FormField label="Nama Penulis">
                      <Input
                        value={formData.author?.name || ''}
                        onChange={(e) => {
                          setSelectedAuthorId('custom');
                          setFormData((prev) => ({
                            ...prev,
                            author: { ...prev.author, name: e.target.value },
                          }));
                        }}
                        className="font-mono text-xs"
                      />
                    </FormField>

                    <FormField label="Bio Ringkas">
                      <Input
                        value={formData.author?.bio || ''}
                        onChange={(e) => {
                          setSelectedAuthorId('custom');
                          setFormData((prev) => ({
                            ...prev,
                            author: { ...prev.author, bio: e.target.value },
                            authorRole: e.target.value,
                          }));
                        }}
                        className="font-mono text-xs"
                      />
                    </FormField>

                    <FormField label="Tautan Profil (URL)">
                      <Input
                        type="url"
                        value={formData.author?.url || ''}
                        onChange={(e) => {
                          setSelectedAuthorId('custom');
                          setFormData((prev) => ({
                            ...prev,
                            author: { ...prev.author, url: e.target.value },
                          }));
                        }}
                        placeholder="https://sumestawsome.xyz"
                        className="font-mono text-xs"
                      />
                    </FormField>

                    <FormField label="Foto Avatar Penulis (Opsional)">
                      <div className="space-y-2.5">
                        <FileDropzone
                          accept="image/*"
                          disabled={uploadingAvatar}
                          onChange={(file) => {
                            if (file) {
                              setSelectedAuthorId('custom');
                              handleAvatarUpload(file);
                            }
                          }}
                          label={uploadingAvatar ? 'Mengunggah avatar...' : 'Unggah foto avatar penulis'}
                          hint="PNG atau JPG"
                        />
                        <Input
                          type="url"
                          value={formData.author?.avatar || ''}
                          onChange={(e) => {
                            setSelectedAuthorId('custom');
                            setFormData((prev) => ({
                              ...prev,
                              author: { ...prev.author, avatar: e.target.value },
                              authorAvatar: e.target.value,
                            }));
                          }}
                          placeholder="https://ui-avatars.com/api/?name=..."
                          className="font-mono text-xs"
                        />
                      </div>
                    </FormField>
                  </div>
                ) : null}
              </CardContent>
            </Card>

            {/* SEO Settings Box */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-mono uppercase tracking-wider text-semesta flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>5. Optimasi Mesin Pencari (SEO)</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField label="Meta Title (Google SERP)">
                  <Input
                    value={formData.seo?.metaTitle || ''}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        seo: { ...prev.seo, metaTitle: e.target.value },
                      }))
                    }
                    placeholder="Judul khusus pencarian Google (50-60 karakter)"
                    className="text-xs"
                  />
                </FormField>

                <FormField label="Meta Description">
                  <Textarea
                    rows={3}
                    maxLength={160}
                    value={formData.seo?.metaDescription || ''}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        seo: { ...prev.seo, metaDescription: e.target.value },
                      }))
                    }
                    placeholder="Deskripsi rangkuman untuk snippet mesin pencari..."
                    className="text-xs"
                  />
                </FormField>

                <FormField label="Kata Kunci Target (Keywords)">
                  <Input
                    value={formData.seo?.keywords || ''}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        seo: { ...prev.seo, keywords: e.target.value },
                      }))
                    }
                    placeholder="deploy vercel, nextjs tutorial, github action"
                    className="font-mono text-xs"
                  />
                </FormField>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Save Button Bar */}
          <div className="pt-4 border-t border-zinc-800 flex items-center justify-end gap-3">
            <Button
              variant="ghost"
              onClick={() => onNavigate('admin-blog')}
              className="font-mono border border-zinc-700"
            >
              Batal
            </Button>
            <Button
              type="submit"
              variant="primary"
              loading={saving}
              leftIcon={<Save className="w-4 h-4" />}
              className="font-mono"
            >
              {saving ? 'Menyimpan ke Firestore...' : 'Simpan Artikel Sekarang'}
            </Button>
          </div>
        </form>
      )}

      {/* Modal Dialog Impor Cepat dari JSON */}
      <Modal
        isOpen={importModalOpen}
        onClose={() => {
          setImportModalOpen(false);
          setJsonError(null);
        }}
        title="Impor Artikel dari Format JSON"
        size="lg"
        footer={
          <>
            <Button
              variant="ghost"
              onClick={() => {
                setImportModalOpen(false);
                setJsonError(null);
              }}
              className="font-mono border border-zinc-700"
            >
              Batal
            </Button>
            <Button
              variant="primary"
              leftIcon={<Sparkles className="w-3.5 h-3.5" />}
              onClick={handleApplyJsonImport}
              className="font-mono"
            >
              Terapkan ke Form
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Text variant="mono" className="text-zinc-400">
            Tempelkan format JSON artikel di bawah ini (objek JSON atau array). Nilai judul, slug, kategori, tag, ringkasan, dan konten Markdown akan otomatis diterapkan ke formulir editor.
          </Text>

          {jsonError ? (
            <Alert variant="danger" className="font-mono text-xs">
              {jsonError}
            </Alert>
          ) : null}

          <Textarea
            rows={12}
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder={`{\n  "title": "Panduan Lengkap...",\n  "slug": "panduan-lengkap",\n  "category": "DevOps & Deployment",\n  "tags": ["Cloudflare", "React"],\n  "excerpt": "Ringkasan artikel...",\n  "content": "# Konten Markdown..."\n}`}
            className="font-mono text-xs leading-relaxed"
          />
        </div>
      </Modal>
    </AdminLayout>
  );
}
