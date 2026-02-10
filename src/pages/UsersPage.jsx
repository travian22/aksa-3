import { useState, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Plus } from 'lucide-react';
import { useToast } from '../hooks/useToast';
import { useAuth } from '../hooks/useAuth';
import { usersApi } from '../api';
import { Card, Button, Modal, Input } from '../components/ui';
import DeleteConfirmModal from '../components/users/DeleteConfirmModal';
import Pagination from '../components/users/Pagination';
import { SkeletonTable, SkeletonCard } from '../components/ui/Skeleton';

export default function UsersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const toast = useToast();
  const { user: currentUser, register } = useAuth();

  const [admins, setAdmins] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deletingUser, setDeletingUser] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const urlPage = parseInt(searchParams.get('page') || '1', 10);
  const urlQuery = searchParams.get('q') || '';
  const [searchInput, setSearchInput] = useState(urlQuery);

  // Register form
  const [registerForm, setRegisterForm] = useState({
    name: '', username: '', email: '', phone: '', password: '', password_confirmation: '',
  });
  const [registerErrors, setRegisterErrors] = useState({});
  const [registering, setRegistering] = useState(false);

  // Fetch admins
  const fetchAdmins = useCallback(async () => {
    setLoading(true);
    try {
      const res = await usersApi.getAll({ name: urlQuery, page: urlPage });
      setAdmins(res.data.users || []);
      setPagination(res.pagination || null);
    } catch (err) {
      toast.error('Error', err.message);
    } finally {
      setLoading(false);
    }
  }, [urlQuery, urlPage]);

  useEffect(() => {
    fetchAdmins();
  }, [fetchAdmins]);

  useEffect(() => {
    setSearchInput(urlQuery);
  }, [urlQuery]);

  const updateParams = useCallback(
    (updates) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(updates).forEach(([key, value]) => {
          if (!value || (value === '1' && key === 'page')) next.delete(key);
          else next.set(key, value);
        });
        return next;
      }, { replace: true });
    },
    [setSearchParams]
  );

  const handleSearch = useCallback(
    (value) => {
      setSearchInput(value);
      updateParams({ q: value, page: '1' });
    },
    [updateParams]
  );

  const handlePageChange = useCallback(
    (page) => {
      updateParams({ page: String(page) });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [updateParams]
  );

  const handleDeleteUser = useCallback(async () => {
    if (!deletingUser) return;
    try {
      await usersApi.delete(deletingUser.id);
      toast.success('Berhasil', `Admin ${deletingUser.name} berhasil dihapus`);
      setDeletingUser(null);
      fetchAdmins();
    } catch (err) {
      toast.error('Error', err.message);
    }
  }, [deletingUser, fetchAdmins, toast]);

  const handleRegisterChange = (field) => (e) => {
    setRegisterForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (registerErrors[field]) setRegisterErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setRegistering(true);
    setRegisterErrors({});
    const result = await register(registerForm);
    if (result.success) {
      toast.success('Berhasil', 'Admin baru berhasil ditambahkan');
      setShowAddModal(false);
      setRegisterForm({ name: '', username: '', email: '', phone: '', password: '', password_confirmation: '' });
      fetchAdmins();
    } else {
      if (result.errors) setRegisterErrors(result.errors);
      toast.error('Error', result.message);
    }
    setRegistering(false);
  };

  const totalItems = pagination?.total || admins.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Admin</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {totalItems} admin total
          </p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus size={16} />
          Tambah Admin
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Cari admin..."
          value={searchInput}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-4 text-sm
            text-gray-900 placeholder-gray-400 transition-colors
            focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400
            dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-500"
        />
      </div>

      {/* Content */}
      {loading ? (
        <>
          <div className="hidden md:block">
            <Card><Card.Body className="p-0"><SkeletonTable rows={5} cols={4} /></Card.Body></Card>
          </div>
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        </>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block">
            <Card>
              <Card.Body className="p-0">
                {admins.length === 0 ? (
                  <div className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">Tidak ada admin ditemukan.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-gray-100 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-800/30">
                        <tr>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Nama</th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Username</th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Email</th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Telepon</th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                        {admins.map((admin) => (
                          <tr key={admin.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                            <td className="whitespace-nowrap px-4 py-3 font-medium text-gray-900 dark:text-white">
                              <div className="flex items-center gap-2">
                                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
                                  <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">{admin.name.charAt(0)}</span>
                                </div>
                                {admin.name}
                              </div>
                            </td>
                            <td className="whitespace-nowrap px-4 py-3 text-gray-500 dark:text-gray-400">@{admin.username}</td>
                            <td className="whitespace-nowrap px-4 py-3 text-gray-500 dark:text-gray-400">{admin.email}</td>
                            <td className="whitespace-nowrap px-4 py-3 text-gray-500 dark:text-gray-400">{admin.phone}</td>
                            <td className="whitespace-nowrap px-4 py-3 text-right">
                              {admin.id !== currentUser?.id && (
                                <button
                                  onClick={() => setDeletingUser(admin)}
                                  className="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500
                                    dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors"
                                >
                                  Hapus
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </Card.Body>
            </Card>
          </div>

          {/* Mobile Cards */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {admins.length === 0 ? (
              <div className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">Tidak ada admin ditemukan.</div>
            ) : admins.map((admin) => (
              <div key={admin.id} className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
                      <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">{admin.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{admin.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">@{admin.username}</p>
                    </div>
                  </div>
                  {admin.id !== currentUser?.id && (
                    <button
                      onClick={() => setDeletingUser(admin)}
                      className="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors text-xs"
                    >
                      Hapus
                    </button>
                  )}
                </div>
                <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 space-y-0.5">
                  <p>{admin.email}</p>
                  <p>{admin.phone}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Pagination */}
      {pagination && (
        <Pagination
          currentPage={pagination.current_page}
          totalItems={pagination.total}
          onPageChange={handlePageChange}
        />
      )}

      {/* Register Admin Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Tambah Admin Baru">
        <form onSubmit={handleRegister} className="space-y-4">
          <Input label="Nama" value={registerForm.name} onChange={handleRegisterChange('name')}
            error={registerErrors.name?.[0]} placeholder="Nama lengkap" required />
          <Input label="Username" value={registerForm.username} onChange={handleRegisterChange('username')}
            error={registerErrors.username?.[0]} placeholder="Username" required />
          <Input label="Email" type="email" value={registerForm.email} onChange={handleRegisterChange('email')}
            error={registerErrors.email?.[0]} placeholder="email@example.com" required />
          <Input label="No. Telepon" value={registerForm.phone} onChange={handleRegisterChange('phone')}
            error={registerErrors.phone?.[0]} placeholder="081234567890" required />
          <Input label="Password" type="password" value={registerForm.password} onChange={handleRegisterChange('password')}
            error={registerErrors.password?.[0]} placeholder="Minimal 8 karakter" required />
          <Input label="Konfirmasi Password" type="password" value={registerForm.password_confirmation}
            onChange={handleRegisterChange('password_confirmation')}
            error={registerErrors.password_confirmation?.[0]} placeholder="Ulangi password" required />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" type="button" onClick={() => setShowAddModal(false)}>Batal</Button>
            <Button type="submit" disabled={registering}>{registering ? 'Menyimpan...' : 'Tambah Admin'}</Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm */}
      <DeleteConfirmModal
        isOpen={!!deletingUser}
        onClose={() => setDeletingUser(null)}
        onConfirm={handleDeleteUser}
        userName={deletingUser?.name}
      />
    </div>
  );
}
