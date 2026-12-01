import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { updateMetaTags } from '../../utils/seo';
import { Shield, Lock, Mail, ArrowRight } from 'lucide-react';
import {
  Alert,
  Button,
  Card,
  CardContent,
  FormField,
  Heading,
  Input,
  SurfaceProvider,
  Text,
  useToast,
} from '@/components/ui';

export default function AdminLogin({ onNavigate = () => {} }) {
  const { login, isAuthenticated, loading: authLoading } = useAuth();
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    return updateMetaTags({
      title: 'CMS Admin | Sumestawsome',
      robots: 'noindex, nofollow',
    });
  }, []);

  // Jika sudah terautentikasi, otomatis redirect ke dashboard blog
  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      onNavigate('admin-blog');
    }
  }, [isAuthenticated, authLoading, onNavigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Harap masukkan email dan kata sandi.');
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      toast.success('Berhasil masuk ke Admin CMS');
      onNavigate('admin-blog');
    } catch (err) {
      console.error('Login error:', err);
      let message = 'Gagal masuk. Periksa kembali email dan kata sandi Anda.';
      if (
        err.code === 'auth/invalid-credential' ||
        err.code === 'auth/wrong-password' ||
        err.code === 'auth/user-not-found'
      ) {
        message = 'Kredensial tidak valid. Email atau kata sandi salah.';
      } else if (err.code === 'auth/too-many-requests') {
        message = 'Terlalu banyak percobaan gagal. Silakan coba beberapa saat lagi.';
      } else if (err.code === 'auth/network-request-failed') {
        message = 'Gagal terhubung ke jaringan. Periksa koneksi internet Anda.';
      } else if (err.message) {
        message = err.message;
      }
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SurfaceProvider surface="dark">
      <div className="min-h-screen bg-zinc-950 flex flex-col justify-center items-center p-4 sm:p-6 font-sans">
        <div className="max-w-md w-full">
          {/* Header Branding */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-semesta/10 border-2 border-semesta mb-4 rounded-none text-semesta">
              <Shield className="w-6 h-6" />
            </div>
            <div className="flex items-center justify-center gap-2.5 mb-2">
              <span className="w-3.5 h-3.5 bg-semesta inline-block" />
              <span className="font-sora text-xl sm:text-2xl font-bold tracking-tight text-white">
                sumestawsome
              </span>
            </div>
            <Heading as="h1" className="text-2xl sm:text-3xl">
              Admin CMS Portal
            </Heading>
            <Text variant="mono" className="mt-1 text-zinc-400">
              sumestawsome.xyz : Manajemen Blog &amp; Konten
            </Text>
          </div>

          {/* Card Form */}
          <Card>
            <CardContent className="p-6 sm:p-8">
              {error ? (
                <Alert variant="danger" className="mb-6 font-mono text-xs">
                  {error}
                </Alert>
              ) : null}

              <form onSubmit={handleSubmit} className="space-y-5">
                <FormField label="Email Administrator" htmlFor="admin-email" required>
                  <Input
                    id="admin-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@sumestawsome.xyz"
                    leftIcon={<Mail className="w-4 h-4" />}
                    className="font-mono"
                    disabled={loading}
                  />
                </FormField>

                <FormField label="Kata Sandi" htmlFor="admin-password" required>
                  <Input
                    id="admin-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    leftIcon={<Lock className="w-4 h-4" />}
                    className="font-mono"
                    disabled={loading}
                  />
                </FormField>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  loading={loading}
                  rightIcon={!loading ? <ArrowRight className="w-4 h-4" /> : null}
                  className="font-mono"
                >
                  {loading ? 'Memverifikasi...' : 'Masuk ke Dashboard'}
                </Button>
              </form>

              <div className="mt-6 pt-6 border-t border-zinc-800/80 text-center">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onNavigate('home')}
                  className="font-mono text-zinc-400 hover:text-semesta"
                >
                  &larr; Kembali ke Beranda Publik
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </SurfaceProvider>
  );
}
