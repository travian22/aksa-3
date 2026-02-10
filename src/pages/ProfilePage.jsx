import { useState, useEffect } from 'react';
import { Save, ArrowLeft, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { profileApi } from '../api';
import { Button, Input, Card } from '../components/ui';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const [form, setForm] = useState({
    name: '',
    username: '',
    phone: '',
    email: '',
  });
  const [errors, setErrors] = useState({});

  const [passwordForm, setPasswordForm] = useState({
    current_password: '',
    new_password: '',
    new_password_confirmation: '',
  });
  const [passwordErrors, setPasswordErrors] = useState({});

  // Fetch profile from API
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await profileApi.getProfile();
        const admin = res.data.admin;
        setForm({
          name: admin.name || '',
          username: admin.username || '',
          phone: admin.phone || '',
          email: admin.email || '',
        });
        updateUser(admin);
      } catch (err) {
        toast.error('Error', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handlePasswordChange = (field) => (e) => {
    setPasswordForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (passwordErrors[field]) setPasswordErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});
    try {
      const res = await profileApi.updateProfile(form);
      updateUser(res.data.admin);
      toast.success('Profil Diperbarui', 'Data profil berhasil diubah');
    } catch (err) {
      if (err.errors) {
        setErrors(err.errors);
      }
      toast.error('Error', err.message);
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setSavingPassword(true);
    setPasswordErrors({});
    try {
      await profileApi.changePassword(passwordForm);
      toast.success('Password Diubah', 'Password berhasil diperbarui');
      setPasswordForm({ current_password: '', new_password: '', new_password_confirmation: '' });
    } catch (err) {
      if (err.errors) {
        setPasswordErrors(err.errors);
      } else {
        setPasswordErrors({ current_password: err.message });
      }
      toast.error('Error', err.message);
    } finally {
      setSavingPassword(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-lg space-y-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded w-1/3" />
          <div className="h-64 bg-gray-200 dark:bg-gray-800 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="rounded-md p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:text-gray-300 dark:hover:bg-gray-800 transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Profile
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Manage your account settings
          </p>
        </div>
      </div>

      {/* Profile Info */}
      <Card>
        <Card.Body className="space-y-5 p-5">
          <div className="flex items-center gap-4 pb-4 border-b border-gray-100 dark:border-gray-800">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 dark:bg-primary-500">
              <span className="text-lg font-semibold text-white">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </span>
            </div>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">{user?.name}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">@{user?.username}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Nama"
              value={form.name}
              onChange={handleChange('name')}
              error={errors.name?.[0] || errors.name}
              placeholder="Nama lengkap"
              required
            />
            <Input
              label="Username"
              value={form.username}
              onChange={handleChange('username')}
              error={errors.username?.[0] || errors.username}
              placeholder="Username"
              required
            />
            <Input
              label="Email"
              type="email"
              value={form.email}
              onChange={handleChange('email')}
              error={errors.email?.[0] || errors.email}
              placeholder="Email"
              required
            />
            <Input
              label="No. Telepon"
              value={form.phone}
              onChange={handleChange('phone')}
              error={errors.phone?.[0] || errors.phone}
              placeholder="081234567890"
              required
            />

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="ghost" type="button" onClick={() => navigate(-1)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                <Save size={15} />
                {saving ? 'Menyimpan...' : 'Simpan'}
              </Button>
            </div>
          </form>
        </Card.Body>
      </Card>

      {/* Change Password */}
      <Card>
        <Card.Header>
          <div className="flex items-center gap-2">
            <Lock size={16} className="text-gray-500" />
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wide">
              Ubah Password
            </h2>
          </div>
        </Card.Header>
        <Card.Body className="p-5">
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <Input
              label="Password Saat Ini"
              type="password"
              value={passwordForm.current_password}
              onChange={handlePasswordChange('current_password')}
              error={passwordErrors.current_password?.[0] || passwordErrors.current_password}
              placeholder="Masukkan password saat ini"
              required
            />
            <Input
              label="Password Baru"
              type="password"
              value={passwordForm.new_password}
              onChange={handlePasswordChange('new_password')}
              error={passwordErrors.new_password?.[0] || passwordErrors.new_password}
              placeholder="Minimal 8 karakter"
              required
            />
            <Input
              label="Konfirmasi Password Baru"
              type="password"
              value={passwordForm.new_password_confirmation}
              onChange={handlePasswordChange('new_password_confirmation')}
              error={passwordErrors.new_password_confirmation?.[0]}
              placeholder="Ulangi password baru"
              required
            />

            <div className="flex justify-end pt-2">
              <Button type="submit" disabled={savingPassword}>
                <Lock size={15} />
                {savingPassword ? 'Menyimpan...' : 'Ubah Password'}
              </Button>
            </div>
          </form>
        </Card.Body>
      </Card>
    </div>
  );
}
