import { useState } from 'react';
import {
  ArrowRight,
  Bell,
  Eye,
  FileText,
  Layers,
  Mail,
  Moon,
  Palette,
  Plus,
  Search,
  Sparkles,
  Sun,
  Trash2,
  TrendingUp,
  Users,
} from 'lucide-react';
import AdminLayout from '@/components/admin/AdminLayout';
import {
  Accordion,
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  CodeBlock,
  ConfirmDialog,
  CopyButton,
  Divider,
  EmptyState,
  FileDropzone,
  FormField,
  Heading,
  IconButton,
  Input,
  Modal,
  Pagination,
  ProgressBar,
  Radio,
  Select,
  Skeleton,
  StatCard,
  StatusDot,
  SurfaceProvider,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  Text,
  Textarea,
  useToast,
} from '@/components/ui';

const JUMP_SECTIONS = [
  { id: 'tipografi-tombol', label: 'Tipografi & Tombol' },
  { id: 'badge-status', label: 'Badge & Status' },
  { id: 'form-input', label: 'Form & Input' },
  { id: 'kartu-data', label: 'Kartu & Data' },
  { id: 'alert-toast-modal', label: 'Alert, Toast & Modal' },
  { id: 'navigasi-state', label: 'Navigasi & State' },
];

function SectionSnippetBar({ title, code, surface }) {
  const isDark = surface === 'dark';
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-2.5 border rounded-none shadow-none ${
        isDark ? 'bg-zinc-900/90 border-zinc-800' : 'bg-white border-zinc-200'
      }`}
    >
      <div className="flex items-center gap-2 min-w-0">
        <span className="w-2 h-2 bg-semesta inline-block shrink-0" />
        <span className={`text-xs font-mono truncate ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
          {title}: <code className="text-semesta font-semibold">{code}</code>
        </span>
      </div>
      <CopyButton text={code} label="Salin Impor" copiedLabel="Tersalin" surface={surface} />
    </div>
  );
}

/**
 * Halaman katalog interaktif Design System Sumestawsome (/admin/design-system).
 */
export default function AdminDesignSystem({ onNavigate = () => {} }) {
  const toast = useToast();

  // Toggle preview permukaan (Terang / Public vs Gelap / Admin)
  const [previewSurface, setPreviewSurface] = useState('light');

  // State demo form & interaksi
  const [searchVal, setSearchVal] = useState('');
  const [emailVal, setEmailVal] = useState('hello@sumestawsome.xyz');
  const [notesVal, setNotesVal] = useState('Catatan arsitektur sistem desain dengan sudut siku tajam 0px.');
  const [selectedCategory, setSelectedCategory] = useState('engineering');
  const [agreeCheck, setAgreeCheck] = useState(true);
  const [secondaryCheck, setSecondaryCheck] = useState(false);
  const [radioMode, setRadioMode] = useState('sharp');
  const [switchActive, setSwitchActive] = useState(true);
  const [switchDraft, setSwitchDraft] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);

  // State demo feedback, overlay, navigasi
  const [showDismissAlert, setShowDismissAlert] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [currentPage, setCurrentPage] = useState(2);

  const isDarkPreview = previewSurface === 'dark';

  return (
    <AdminLayout currentAdminView="design-system" onNavigate={onNavigate}>
      {/* Sticky Header & Navigation Bar */}
      <div className="sticky top-16 z-30 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-3.5 bg-zinc-950/95 backdrop-blur border-b border-zinc-800 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="w-8 h-8 bg-semesta text-white flex items-center justify-center rounded-none shrink-0">
              <Palette className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="font-sora text-base sm:text-lg font-bold tracking-tight text-white">
                  Sumestawsome UI Kit
                </h1>
                <Badge variant="semesta" size="sm" surface="dark">
                  v1.0.0 : Sharp 0px
                </Badge>
              </div>
              <p className="text-[11px] font-mono text-zinc-400 mt-0.5">
                27+ Komponen Reusable (@/components/ui) : Zero Rounded &amp; Zero Shadow
              </p>
            </div>
          </div>

          {/* Toggle Mode Permukaan & Tautan Lompat Cepat */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex border border-zinc-800 bg-zinc-900 p-0.5 rounded-none">
              <button
                type="button"
                onClick={() => setPreviewSurface('light')}
                className={`px-2.5 py-1.5 text-xs font-mono font-semibold rounded-none inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  !isDarkPreview
                    ? 'bg-white text-zinc-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Mode Terang / Public</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewSurface('dark')}
                className={`px-2.5 py-1.5 text-xs font-mono font-semibold rounded-none inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isDarkPreview
                    ? 'bg-semesta text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Mode Gelap / Admin</span>
              </button>
            </div>
          </div>
        </div>

        {/* Sticky Section Jump Links */}
        <nav className="flex flex-wrap items-center gap-1.5 mt-3 pt-3 border-t border-zinc-800/80">
          {JUMP_SECTIONS.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="px-2.5 py-1 text-[11px] font-mono font-semibold text-zinc-400 hover:text-white hover:bg-semesta border border-zinc-800 hover:border-semesta rounded-none transition-colors"
            >
              {sec.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Preview Surface Canvas */}
      <SurfaceProvider surface={previewSurface}>
        <div
          className={`border p-4 sm:p-6 lg:p-8 rounded-none shadow-none space-y-12 transition-colors duration-200 ${
            isDarkPreview
              ? 'bg-zinc-950 border-zinc-800 text-zinc-100'
              : 'bg-slate-50 border-zinc-200 text-zinc-900'
          }`}
        >
          {/* 1. TIPOGRAFI & TOMBOL */}
          <section id="tipografi-tombol" className="scroll-mt-40 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <Badge variant="semesta" size="sm" className="mb-2">
                  01 : Tipografi &amp; Aksi
                </Badge>
                <Heading as="h2">Tipografi Sora, Teks &amp; Varian Tombol</Heading>
              </div>
              <Text variant="mono">5 Komponen : Heading, Text, Button, IconButton, CopyButton</Text>
            </div>

            <SectionSnippetBar
              title="Impor"
              code="import { Heading, Text, Button, IconButton, CopyButton } from '@/components/ui';"
              surface={previewSurface}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Hierarki Heading &amp; Text</CardTitle>
                  <CardDescription>
                    Font Sora untuk heading dan body, serta Roboto Mono tabular untuk metadata.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Heading as="h1">Heading H1 : Rekayasa Web Modern</Heading>
                  <Heading as="h2">Heading H2 : Sistem Desain Presisi</Heading>
                  <Heading as="h3">Heading H3 : Struktur Grid Siku Tajam</Heading>
                  <Heading as="h4">Heading H4 : Detail Kartu Komponen</Heading>
                  <Divider label="Varian Paragraf" />
                  <Text variant="lead">
                    Lead : Membangun antarmuka bersih tanpa sudut membulat maupun bayangan berlebih.
                  </Text>
                  <Text variant="body">
                    Body : Kontras warna dijaga oleh border zinc-200 di latar terang dan zinc-800 di panel admin.
                  </Text>
                  <Text variant="muted">
                    Muted : Catatan sekunder atau keterangan pendukung formulir.
                  </Text>
                  <Text variant="caption">
                    Caption : Diperbarui otomatis oleh modul sinkronisasi Firestore.
                  </Text>
                  <Text variant="mono">
                    Mono : 2026-12-02 : Rp 1.250.000 : 1.482 views
                  </Text>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Button, IconButton &amp; CopyButton</CardTitle>
                  <CardDescription>
                    Seluruh tombol wajib menggunakan sudut 0px (rounded-none) dan tanpa bayangan.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2.5">
                    <Button variant="primary" leftIcon={<Plus className="w-4 h-4" />}>
                      Primary Semesta
                    </Button>
                    <Button variant="white">White</Button>
                    <Button variant="black">Black</Button>
                    <Button variant="outline" rightIcon={<ArrowRight className="w-4 h-4" />}>
                      Outline
                    </Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="success">Success</Button>
                    <Button variant="danger" leftIcon={<Trash2 className="w-4 h-4" />}>
                      Danger
                    </Button>
                  </div>

                  <Divider label="Ukuran & State" />

                  <div className="flex flex-wrap items-center gap-2.5">
                    <Button size="sm">Kecil (sm)</Button>
                    <Button size="md">Sedang (md)</Button>
                    <Button size="lg">Besar (lg)</Button>
                    <Button loading>Loading</Button>
                    <Button disabled>Disabled</Button>
                  </div>

                  <Divider label="IconButton & CopyButton" />

                  <div className="flex flex-wrap items-center gap-2.5">
                    <IconButton variant="primary" ariaLabel="Tambah" icon={<Plus className="w-4 h-4" />} />
                    <IconButton variant="white" ariaLabel="Notifikasi" icon={<Bell className="w-4 h-4" />} />
                    <IconButton variant="black" ariaLabel="Cari" icon={<Search className="w-4 h-4" />} />
                    <IconButton variant="ghost" ariaLabel="Pratinjau" icon={<Eye className="w-4 h-4" />} />
                    <IconButton variant="danger" ariaLabel="Hapus" icon={<Trash2 className="w-4 h-4" />} />
                    <Divider orientation="vertical" className="mx-1 h-6" />
                    <CopyButton
                      text="npm run build"
                      label="Salin Perintah"
                      copiedLabel="Tersalin"
                      size="md"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* 2. BADGE, STATUS & INDIKATOR */}
          <section id="badge-status" className="scroll-mt-40 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <Badge variant="semesta" size="sm" className="mb-2">
                  02 : Badge &amp; Indikator
                </Badge>
                <Heading as="h2">Badge, StatusDot, ProgressBar &amp; Divider</Heading>
              </div>
              <Text variant="mono">4 Komponen : Badge, StatusDot, ProgressBar, Divider</Text>
            </div>

            <SectionSnippetBar
              title="Impor"
              code="import { Badge, StatusDot, ProgressBar, Divider } from '@/components/ui';"
              surface={previewSurface}
            />

            <Card>
              <CardContent className="space-y-6">
                <div>
                  <Text variant="mono" className="font-semibold mb-2.5">
                    Varian Badge (7 Varian)
                  </Text>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="semesta">Semesta #5b21b6</Badge>
                    <Badge variant="neutral">Neutral</Badge>
                    <Badge variant="black">Black Solid</Badge>
                    <Badge variant="outline">Outline</Badge>
                    <Badge variant="success">Success</Badge>
                    <Badge variant="warning">Warning</Badge>
                    <Badge variant="danger">Danger</Badge>
                  </div>
                </div>

                <Divider label="StatusDot Monospaced" />

                <div className="flex flex-wrap items-center gap-6">
                  <StatusDot status="active" pulse label="Sistem Aktif" />
                  <StatusDot status="published" label="Published" />
                  <StatusDot status="draft" label="Draft" />
                  <StatusDot status="pending" label="Menunggu Review" />
                  <StatusDot status="error" label="Koneksi Terputus" />
                </div>

                <Divider label="ProgressBar Flat" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <ProgressBar value={78} max={100} color="semesta" label="Progres Rilis (Semesta)" showPercentage />
                  <ProgressBar value={4} max={5} color="black" label="Kelengkapan Modul (Black)" showRatio />
                  <ProgressBar value={100} max={100} color="emerald" label="Build Selesai (Emerald)" showPercentage />
                </div>
              </CardContent>
            </Card>
          </section>

          {/* 3. FORMULIR & INPUT */}
          <section id="form-input" className="scroll-mt-40 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <Badge variant="semesta" size="sm" className="mb-2">
                  03 : Formulir &amp; Input
                </Badge>
                <Heading as="h2">Input, Select, Textarea, Kontrol &amp; FileDropzone</Heading>
              </div>
              <Text variant="mono">
                8 Ekspor : FormField, Input, Textarea, Select, Checkbox, Radio, Switch, FileDropzone
              </Text>
            </div>

            <SectionSnippetBar
              title="Impor"
              code="import { FormField, Input, Textarea, Select, Checkbox, Radio, Switch, FileDropzone } from '@/components/ui';"
              surface={previewSurface}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Input Teks, Select &amp; Textarea</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField label="Pencarian Artikel" htmlFor="ui-search" hint="Tekan untuk memfilter daftar secara instan.">
                    <Input
                      id="ui-search"
                      value={searchVal}
                      onChange={(e) => setSearchVal(e.target.value)}
                      placeholder="Cari komponen atau slug artikel..."
                      leftIcon={<Search className="w-4 h-4" />}
                    />
                  </FormField>

                  <FormField label="Alamat Email Kontak" htmlFor="ui-email" required>
                    <Input
                      id="ui-email"
                      type="email"
                      value={emailVal}
                      onChange={(e) => setEmailVal(e.target.value)}
                      leftIcon={<Mail className="w-4 h-4" />}
                    />
                  </FormField>

                  <FormField label="Kategori Artikel" htmlFor="ui-select">
                    <Select
                      id="ui-select"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      options={[
                        { value: 'engineering', label: 'Web Engineering & Frontend' },
                        { value: 'design', label: 'Visual Design & UI Systems' },
                        { value: 'tooling', label: 'Productivity & Developer Tools' },
                      ]}
                    />
                  </FormField>

                  <FormField
                    label="Ringkasan Meta Deskripsi"
                    htmlFor="ui-textarea"
                    error={!notesVal.trim() ? 'Ringkasan tidak boleh kosong.' : ''}
                  >
                    <Textarea
                      id="ui-textarea"
                      rows={3}
                      maxLength={160}
                      value={notesVal}
                      onChange={(e) => setNotesVal(e.target.value)}
                      error={!notesVal.trim()}
                    />
                  </FormField>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Checkbox, Radio, Switch &amp; FileDropzone</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="space-y-2.5">
                    <Text variant="mono" className="font-semibold">
                      Checkbox
                    </Text>
                    <div className="space-y-2">
                      <Checkbox
                        id="ui-cb-1"
                        checked={agreeCheck}
                        onChange={(e) => setAgreeCheck(e.target.checked)}
                        label="Terapkan geometri siku 0px di seluruh halaman"
                        description="Wajib aktif pada komponen layout maupun kartu konten."
                      />
                      <Checkbox
                        id="ui-cb-2"
                        checked={secondaryCheck}
                        onChange={(e) => setSecondaryCheck(e.target.checked)}
                        label="Tampilkan metadata waktu baca"
                      />
                    </div>
                  </div>

                  <Divider />

                  <div className="space-y-2.5">
                    <Text variant="mono" className="font-semibold">
                      Radio Group
                    </Text>
                    <div className="flex flex-wrap gap-5">
                      <Radio
                        id="ui-rad-1"
                        name="geo-style"
                        value="sharp"
                        checked={radioMode === 'sharp'}
                        onChange={(e) => setRadioMode(e.target.value)}
                        label="Sharp 0px (Baku)"
                      />
                      <Radio
                        id="ui-rad-2"
                        name="geo-style"
                        value="minimal"
                        checked={radioMode === 'minimal'}
                        onChange={(e) => setRadioMode(e.target.value)}
                        label="Minimal Border"
                      />
                    </div>
                  </div>

                  <Divider />

                  <div className="space-y-3">
                    <Text variant="mono" className="font-semibold">
                      Switch Toggle
                    </Text>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <Switch
                        id="ui-sw-1"
                        checked={switchActive}
                        onChange={setSwitchActive}
                        label="Publikasi Otomatis"
                      />
                      <Switch
                        id="ui-sw-2"
                        checked={switchDraft}
                        onChange={setSwitchDraft}
                        label="Mode Pratinjau"
                      />
                    </div>
                  </div>

                  <Divider />

                  <FormField label="Unggah Gambar Cover" hint="Klik atau seret berkas untuk melihat pratinjau metadata.">
                    <FileDropzone file={uploadedFile} onChange={setUploadedFile} />
                  </FormField>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* 4. KARTU, DATA & TATA LETAK */}
          <section id="kartu-data" className="scroll-mt-40 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <Badge variant="semesta" size="sm" className="mb-2">
                  04 : Kartu &amp; Data
                </Badge>
                <Heading as="h2">StatCard, Card, Table, Avatar &amp; CodeBlock</Heading>
              </div>
              <Text variant="mono">5 Komponen : Card, StatCard, Table, Avatar, CodeBlock</Text>
            </div>

            <SectionSnippetBar
              title="Impor"
              code="import { Card, CardHeader, CardTitle, CardContent, CardFooter, StatCard, Table, Avatar, CodeBlock } from '@/components/ui';"
              surface={previewSurface}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Total Artikel"
                value="30"
                subtitle="Koleksi blog aktif"
                trend="+4 bulan ini"
                accent="semesta"
                icon={<FileText className="w-4 h-4" />}
              />
              <StatCard
                title="Total Views"
                value="1.842"
                subtitle="Seluruh artikel terbit"
                trend="+18%"
                accent="emerald"
                icon={<Eye className="w-4 h-4" />}
              />
              <StatCard
                title="Pengunjung 7 Hari"
                value="312"
                subtitle="Sumber Google & Sosial"
                trend="Stabil"
                accent="cyan"
                icon={<TrendingUp className="w-4 h-4" />}
              />
              <StatCard
                title="Penulis Terdaftar"
                value="2"
                subtitle="Tim editor aktif"
                icon={<Users className="w-4 h-4" />}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Avatar &amp; Struktur Card</CardTitle>
                  <CardDescription>
                    Avatar mendukung gambar profil maupun fallback inisial persegi.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <Avatar name="Putu Agus Sumerta" size="sm" />
                    <Avatar name="Putu Agus Sumerta" size="md" />
                    <Avatar name="Sumestawsome Studio" size="lg" />
                    <Avatar
                      src="/favicon.svg"
                      alt="Logo Sumestawsome"
                      name="Sumestawsome"
                      size="xl"
                    />
                  </div>
                  <Text variant="muted">
                    Setiap komponen kartu menyediakan CardHeader, CardTitle, CardDescription, CardContent, dan CardFooter.
                  </Text>
                </CardContent>
                <CardFooter>
                  <Text variant="caption">Identitas Visual Sumestawsome</Text>
                  <Button size="sm" variant="outline">
                    Lihat Detail
                  </Button>
                </CardFooter>
              </Card>

              <CodeBlock
                filename="contoh-penggunaan.jsx"
                language="jsx"
                code={`import { Button, Badge, useToast } from '@/components/ui';

export function PublishAction() {
  const toast = useToast();
  return (
    <Button onClick={() => toast.success('Artikel diterbitkan!')}>
      Terbitkan Sekarang
    </Button>
  );
}`}
              />
            </div>

            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Komponen</TableHeader>
                  <TableHeader>Kategori</TableHeader>
                  <TableHeader>Geometri</TableHeader>
                  <TableHeader>Status</TableHeader>
                  <TableHeader className="text-right">Versi</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell className="font-sora font-bold">Button</TableCell>
                  <TableCell>Tipografi &amp; Aksi</TableCell>
                  <TableCell className="font-mono text-xs">rounded-none</TableCell>
                  <TableCell>
                    <StatusDot status="active" label="Siap Pakai" />
                  </TableCell>
                  <TableCell className="text-right font-mono tabular-nums">1.0.0</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-sora font-bold">FileDropzone</TableCell>
                  <TableCell>Formulir &amp; Input</TableCell>
                  <TableCell className="font-mono text-xs">border-dashed</TableCell>
                  <TableCell>
                    <StatusDot status="published" label="Tersedia" />
                  </TableCell>
                  <TableCell className="text-right font-mono tabular-nums">1.0.0</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-sora font-bold">ToastProvider</TableCell>
                  <TableCell>Feedback &amp; Overlay</TableCell>
                  <TableCell className="font-mono text-xs">border-l-4</TableCell>
                  <TableCell>
                    <StatusDot status="active" pulse label="Global Root" />
                  </TableCell>
                  <TableCell className="text-right font-mono tabular-nums">1.0.0</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </section>

          {/* 5. ALERT, TOAST & MODAL */}
          <section id="alert-toast-modal" className="scroll-mt-40 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <Badge variant="semesta" size="sm" className="mb-2">
                  05 : Feedback &amp; Overlay
                </Badge>
                <Heading as="h2">Alert Inline, Toast Notification, Modal &amp; ConfirmDialog</Heading>
              </div>
              <Text variant="mono">4 Komponen : Alert, ToastProvider/useToast, Modal, ConfirmDialog</Text>
            </div>

            <SectionSnippetBar
              title="Impor"
              code="import { Alert, Modal, ConfirmDialog, useToast } from '@/components/ui';"
              surface={previewSurface}
            />

            <div className="space-y-3">
              {showDismissAlert ? (
                <Alert
                  variant="info"
                  title="Informasi Sistem Desain (Dapat Ditutup)"
                  onClose={() => setShowDismissAlert(false)}
                >
                  Seluruh komponen menggunakan border kiri 4px dan warna aksen utama #5b21b6 untuk alert bertipe info.
                </Alert>
              ) : (
                <Button size="sm" variant="outline" onClick={() => setShowDismissAlert(true)}>
                  Tampilkan Kembali Alert Info
                </Button>
              )}
              <Alert variant="success" title="Sinkronisasi Berhasil">
                Artikel blog dan sitemap XML telah diperbarui tanpa error.
              </Alert>
              <Alert variant="warning" title="Perhatian Konfigurasi">
                Pastikan aturan Firestore mengizinkan penulisan ke koleksi post_views sebelum rilis produksi.
              </Alert>
              <Alert variant="danger" title="Penghapusan Permanen">
                Artikel yang dihapus tidak dapat dipulihkan kembali dari cloud storage.
              </Alert>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Simulasi Interaktif Toast, Modal &amp; ConfirmDialog</CardTitle>
                <CardDescription>
                  Klik tombol di bawah untuk memicu notifikasi toast di pojok kanan bawah atau membuka dialog overlay.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2.5">
                <Button
                  variant="primary"
                  leftIcon={<Sparkles className="w-4 h-4" />}
                  onClick={() => toast.semesta('Toast Semesta', 'Notifikasi primer dengan aksen #5b21b6.')}
                >
                  Trigger Toast Semesta
                </Button>
                <Button
                  variant="success"
                  onClick={() => toast.success('Berhasil Disimpan', 'Perubahan artikel telah tercatat di Firestore.')}
                >
                  Trigger Toast Success
                </Button>
                <Button
                  variant="white"
                  onClick={() => toast.warning('Peringatan Draft', 'Artikel belum memiliki gambar thumbnail.')}
                >
                  Trigger Toast Warning
                </Button>
                <Button
                  variant="danger"
                  onClick={() => toast.danger('Gagal Memproses', 'Koneksi ke server Firestore terputus.')}
                >
                  Trigger Toast Danger
                </Button>
                <Divider orientation="vertical" className="mx-1 h-8 hidden sm:inline-block" />
                <Button variant="black" onClick={() => setModalOpen(true)}>
                  Buka Demo Modal
                </Button>
                <Button variant="outline" onClick={() => setConfirmOpen(true)}>
                  Buka ConfirmDialog
                </Button>
              </CardContent>
            </Card>
          </section>

          {/* 6. NAVIGASI & STATE */}
          <section id="navigasi-state" className="scroll-mt-40 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <Badge variant="semesta" size="sm" className="mb-2">
                  06 : Navigasi &amp; State
                </Badge>
                <Heading as="h2">Tabs, Breadcrumb, Pagination, Accordion, EmptyState &amp; Skeleton</Heading>
              </div>
              <Text variant="mono">6 Komponen : Tabs, Breadcrumb, Pagination, Accordion, EmptyState, Skeleton</Text>
            </div>

            <SectionSnippetBar
              title="Impor"
              code="import { Tabs, Breadcrumb, Pagination, Accordion, EmptyState, Skeleton } from '@/components/ui';"
              surface={previewSurface}
            />

            <Card>
              <CardContent className="space-y-6">
                <div>
                  <Text variant="mono" className="font-semibold mb-2">
                    Breadcrumb
                  </Text>
                  <Breadcrumb
                    items={[
                      { label: 'Admin CMS', onClick: () => onNavigate('admin-blog') },
                      { label: 'Design System', onClick: () => {} },
                      { label: 'Navigasi & State' },
                    ]}
                  />
                </div>

                <Divider />

                <Tabs
                  activeTab={activeTab}
                  onChange={setActiveTab}
                  tabs={[
                    {
                      key: 'overview',
                      label: 'Ringkasan Sistem',
                      badge: '27',
                      icon: <Layers className="w-3.5 h-3.5" />,
                      content: (
                        <Text variant="body">
                          Tab ini menggunakan garis bawah tegas border-b-2 border-semesta dengan sudut tajam 0px.
                        </Text>
                      ),
                    },
                    {
                      key: 'skeleton',
                      label: 'Skeleton Loading',
                      content: (
                        <div className="space-y-3 max-w-lg">
                          <Skeleton className="h-6 w-2/3" />
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-5/6" />
                          <div className="flex gap-3 pt-1">
                            <Skeleton className="h-9 w-28" />
                            <Skeleton className="h-9 w-28" />
                          </div>
                        </div>
                      ),
                    },
                    {
                      key: 'empty',
                      label: 'Empty State',
                      content: (
                        <EmptyState
                          title="Belum ada log aktivitas"
                          description="Semua riwayat perubahan konfigurasi akan tampil di sini setelah admin melakukan pembaruan."
                          action={
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => toast.semesta('Membuat data contoh')}
                            >
                              Buat Entri Baru
                            </Button>
                          }
                        />
                      ),
                    },
                  ]}
                />

                <Divider label="Pagination & Accordion" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                  <div className="space-y-3">
                    <Text variant="mono" className="font-semibold">
                      Pagination (Halaman aktif : {currentPage})
                    </Text>
                    <Pagination
                      currentPage={currentPage}
                      totalPages={5}
                      onPageChange={setCurrentPage}
                      className="justify-start"
                    />
                  </div>

                  <Accordion
                    items={[
                      {
                        id: 'acc-1',
                        title: 'Mengapa Sumestawsome memakai sudut 0px (rounded-none)?',
                        content:
                          'Geometri siku tajam memberi karakter editorial teknis yang konsisten, kontras jelas antar blok grid, dan membedakan identitas visual portofolio.',
                      },
                      {
                        id: 'acc-2',
                        title: 'Bagaimana menggunakan toast di halaman admin maupun publik?',
                        content:
                          'Panggil hook useToast() dari @/components/ui, lalu jalankan toast.semesta(), toast.success(), toast.warning(), atau toast.danger().',
                      },
                      {
                        id: 'acc-3',
                        title: 'Apakah komponen mendukung mode terang dan gelap sekaligus?',
                        content:
                          'Ya, seluruh komponen membaca SurfaceProvider secara otomatis atau dapat di-override langsung melalui prop surface="light" atau surface="dark".',
                      },
                    ]}
                  />
                </div>
              </CardContent>
            </Card>
          </section>
        </div>

        {/* Modal Demo */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Pratinjau Modal Sumestawsome"
          size="md"
          footer={
            <>
              <Button variant="white" onClick={() => setModalOpen(false)}>
                Tutup
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  setModalOpen(false);
                  toast.success('Aksi Modal Dijalankan', 'Konfigurasi modal berhasil disimpan.');
                }}
              >
                Simpan Perubahan
              </Button>
            </>
          }
        >
          <div className="space-y-4">
            <Text variant="body">
              Modal ini mengikuti mode permukaan aktif ({isDarkPreview ? 'Gelap / Admin' : 'Terang / Public'}) dengan sudut 0px dan tombol Escape untuk menutup.
            </Text>
            <Alert variant="info" title="Tips Aksesibilitas">
              Klik area backdrop gelap di luar dialog atau tekan tombol Escape pada keyboard untuk menutup modal ini.
            </Alert>
          </div>
        </Modal>

        {/* ConfirmDialog Demo */}
        <ConfirmDialog
          isOpen={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          onConfirm={() => {
            setConfirmOpen(false);
            toast.danger('Simulasi Hapus Dikonfirmasi', 'Dialog konfirmasi bekerja dengan semestinya.');
          }}
          title="Konfirmasi Penghapusan Data"
          description="Apakah Anda yakin ingin menghapus item contoh ini? Tindakan simulasi ini aman dicoba pada halaman Design System."
          confirmLabel="Ya, Lanjutkan"
          cancelLabel="Batal"
          variant="danger"
        />
      </SurfaceProvider>
    </AdminLayout>
  );
}
