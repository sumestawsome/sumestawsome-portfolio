import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MetricBar from './components/MetricBar';
import Showcase from './components/Showcase';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import About from './pages/About';
import Karya from './pages/frontpages/Karya';
import Layanan from './pages/frontpages/Layanan';
import Blog from './pages/frontpages/Blog';
import BlogDetail from './pages/frontpages/BlogDetail';
import AdminLogin from './pages/admin/AdminLogin';
import AdminBlogList from './pages/admin/AdminBlogList';
import AdminBlogEditor from './pages/admin/AdminBlogEditor';
import AdminKaryaList from './pages/admin/AdminKaryaList';
import AdminKaryaEditor from './pages/admin/AdminKaryaEditor';
import AdminAuthors from './pages/admin/AdminAuthors';
import AdminDesignSystem from './pages/admin/AdminDesignSystem';
import AdminRouteGuard from './components/admin/AdminRouteGuard';
import OtonanTool from './pages/tools/OtonanTool';
import {
  HOME_STRUCTURED_DATA,
  removeJsonLdSchema,
  setJsonLdSchema,
  updateMetaTags,
} from './utils/seo';

export default function App() {
  const [currentView, setCurrentView] = useState(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path === '/karya' || hash === '#karya-gallery' || hash === '#karya-page') return 'karya';
      if (path === '/about' || hash === '#about') return 'about';
      if (path === '/layanan' || hash === '#layanan-page') return 'layanan';
      if (path === '/blog') return 'blog';
      if (path.startsWith('/blog/')) return 'blog-detail';
      if (path === '/tools/cari-tanggal-lahir-otonan' || path.startsWith('/tools/cari-tanggal-lahir-otonan')) return 'tool-otonan';
      if (path === '/admin/login') return 'admin-login';
      if (path === '/admin/karya/create' || path === '/admin/karya/editor') return 'admin-karya-create';
      if (path.startsWith('/admin/karya/edit/')) return 'admin-karya-edit';
      if (path === '/admin/karya') return 'admin-karya';
      if (path === '/admin/authors') return 'admin-authors';
      if (path === '/admin/design-system') return 'admin-design-system';
      if (path === '/admin/blog/create') return 'admin-blog-create';
      if (path.startsWith('/admin/blog/edit/')) return 'admin-blog-edit';
      if (path === '/admin/blog' || path === '/admin' || path === '/admin/') return 'admin-blog';
    }
    return 'home';
  });

  const [currentSlug, setCurrentSlug] = useState(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      if (path.startsWith('/blog/')) {
        return path.replace(/^\/blog\//, '').split('/')[0];
      }
      if (path.startsWith('/admin/blog/edit/')) {
        return path.replace(/^\/admin\/blog\/edit\//, '').split('/')[0];
      }
      if (path.startsWith('/admin/karya/edit/')) {
        return path.replace(/^\/admin\/karya\/edit\//, '').split('/')[0];
      }
    }
    return '';
  });

  const navigateTo = (view, targetParam) => {
    setCurrentView(view);
    if (view === 'karya') {
      window.history.pushState(null, '', '/karya');
    } else if (view === 'about') {
      window.history.pushState(null, '', '/about');
    } else if (view === 'layanan') {
      window.history.pushState(null, '', '/layanan');
    } else if (view === 'blog') {
      window.history.pushState(null, '', '/blog');
    } else if (view === 'blog-detail') {
      const slug = targetParam || '';
      setCurrentSlug(slug);
      window.history.pushState(null, '', `/blog/${slug}`);
    } else if (view === 'tool-otonan') {
      window.history.pushState(null, '', '/tools/cari-tanggal-lahir-otonan');
    } else if (view === 'admin-login') {
      window.history.pushState(null, '', '/admin/login');
    } else if (view === 'admin-karya') {
      window.history.pushState(null, '', '/admin/karya');
    } else if (view === 'admin-karya-create') {
      window.history.pushState(null, '', '/admin/karya/create');
    } else if (view === 'admin-karya-edit') {
      const slug = targetParam || '';
      setCurrentSlug(slug);
      window.history.pushState(null, '', `/admin/karya/edit/${slug}`);
    } else if (view === 'admin-blog') {
      window.history.pushState(null, '', '/admin/blog');
    } else if (view === 'admin-authors') {
      window.history.pushState(null, '', '/admin/authors');
    } else if (view === 'admin-design-system') {
      window.history.pushState(null, '', '/admin/design-system');
    } else if (view === 'admin-blog-create') {
      window.history.pushState(null, '', '/admin/blog/create');
    } else if (view === 'admin-blog-edit') {
      const slug = targetParam || '';
      setCurrentSlug(slug);
      window.history.pushState(null, '', `/admin/blog/edit/${slug}`);
    } else {
      window.history.pushState(null, '', '/' + (targetParam ? targetParam : ''));
    }
    window.scrollTo(0, 0);
  };

  // Otomatisasi scroll ke paling atas saat berganti halaman/rute
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView, currentSlug]);

  // Metadata SEO & Structured Data dinamis untuk halaman Beranda (/)
  useEffect(() => {
    if (currentView !== 'home') {
      removeJsonLdSchema('sumestawsome-home-schema');
      return undefined;
    }

    const cleanupSchema = setJsonLdSchema('sumestawsome-home-schema', HOME_STRUCTURED_DATA);
    const cleanupMeta = updateMetaTags({
      title: 'Agus Sumerta | Web Developer & Creative Designer - Sumestawsome',
      description:
        'Jasa pembuatan website, desain grafis, dan motion graphics oleh Agus Sumerta (Sumestawsome). Solusi digital siap pakai dengan alur konsultasi santai dan transparan.',
      canonical: 'https://sumestawsome.xyz/',
      ogImage:
        'https://res.cloudinary.com/dtjbo9dba/image/upload/v1791253452/Screenshot_2026-10-06_102344_sx1sey.png',
      ogType: 'website',
      robots: 'index, follow',
    });

    return () => {
      cleanupMeta();
      cleanupSchema();
    };
  }, [currentView]);

  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path === '/karya' || hash === '#karya-gallery') {
        setCurrentView('karya');
      } else if (path === '/about' || hash === '#about') {
        setCurrentView('about');
      } else if (path === '/layanan' || hash === '#layanan-page') {
        setCurrentView('layanan');
      } else if (path === '/blog') {
        setCurrentView('blog');
      } else if (path.startsWith('/blog/')) {
        const slug = path.replace(/^\/blog\//, '').split('/')[0];
        setCurrentSlug(slug);
        setCurrentView('blog-detail');
      } else if (path === '/tools/cari-tanggal-lahir-otonan' || path.startsWith('/tools/cari-tanggal-lahir-otonan')) {
        setCurrentView('tool-otonan');
      } else if (path === '/admin/login') {
        setCurrentView('admin-login');
      } else if (path === '/admin/karya/create' || path === '/admin/karya/editor') {
        setCurrentView('admin-karya-create');
      } else if (path.startsWith('/admin/karya/edit/')) {
        const slug = path.replace(/^\/admin\/karya\/edit\//, '').split('/')[0];
        setCurrentSlug(slug);
        setCurrentView('admin-karya-edit');
      } else if (path === '/admin/karya') {
        setCurrentView('admin-karya');
      } else if (path === '/admin/authors') {
        setCurrentView('admin-authors');
      } else if (path === '/admin/design-system') {
        setCurrentView('admin-design-system');
      } else if (path === '/admin/blog/create') {
        setCurrentView('admin-blog-create');
      } else if (path.startsWith('/admin/blog/edit/')) {
        const slug = path.replace(/^\/admin\/blog\/edit\//, '').split('/')[0];
        setCurrentSlug(slug);
        setCurrentView('admin-blog-edit');
      } else if (path === '/admin/blog' || path === '/admin' || path === '/admin/') {
        setCurrentView('admin-blog');
      } else {
        setCurrentView('home');
      }
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  // Tampilan Tool Khusus OtonanE
  if (currentView === 'tool-otonan') {
    return <OtonanTool onNavigate={navigateTo} />;
  }

  // Jika tampilan admin, sajikan tampilan admin tersendiri tanpa Navbar/Footer publik
  if (currentView.startsWith('admin-')) {
    if (currentView === 'admin-login') {
      return <AdminLogin onNavigate={navigateTo} />;
    }

    return (
      <AdminRouteGuard onNavigate={navigateTo}>
        {currentView === 'admin-authors' ? (
          <AdminAuthors onNavigate={navigateTo} />
        ) : currentView === 'admin-design-system' ? (
          <AdminDesignSystem onNavigate={navigateTo} />
        ) : currentView === 'admin-blog-create' ? (
          <AdminBlogEditor onNavigate={navigateTo} />
        ) : currentView === 'admin-blog-edit' ? (
          <AdminBlogEditor slug={currentSlug} onNavigate={navigateTo} />
        ) : currentView === 'admin-blog' ? (
          <AdminBlogList onNavigate={navigateTo} />
        ) : currentView === 'admin-karya-create' ? (
          <AdminKaryaEditor onNavigate={navigateTo} />
        ) : currentView === 'admin-karya-edit' ? (
          <AdminKaryaEditor slug={currentSlug} onNavigate={navigateTo} />
        ) : (
          <AdminKaryaList onNavigate={navigateTo} />
        )}
      </AdminRouteGuard>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-semesta/15 selection:text-semesta flex flex-col justify-between">
      <Navbar currentView={currentView} onNavigate={navigateTo} />
      <main className="flex-1">
        {currentView === 'karya' ? (
          <Karya onNavigate={navigateTo} />
        ) : currentView === 'about' ? (
          <About onNavigate={navigateTo} />
        ) : currentView === 'layanan' ? (
          <Layanan onNavigate={navigateTo} />
        ) : currentView === 'blog' ? (
          <Blog onNavigate={navigateTo} />
        ) : currentView === 'blog-detail' ? (
          <BlogDetail slug={currentSlug} onNavigate={navigateTo} />
        ) : (
          <>
            <Hero />
            <MetricBar />
            <Showcase />
            <Services />
            <Contact />
          </>
        )}
      </main>
      <Footer currentView={currentView} onNavigate={navigateTo} />
    </div>
  );
}
