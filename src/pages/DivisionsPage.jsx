import { useState, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Plus, Pencil, Trash2 } from 'lucide-react';
import { useToast } from '../hooks/useToast';
import { divisionsApi } from '../api';
import { Card, Button, Modal, Input } from '../components/ui';
import Pagination from '../components/users/Pagination';
import { SkeletonTable, SkeletonCard } from '../components/ui/Skeleton';

export default function DivisionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const toast = useToast();

  const [divisions, setDivisions] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modal states
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingDivision, setEditingDivision] = useState(null);
  const [deletingDivision, setDeletingDivision] = useState(null);

  // Form
  const [formName, setFormName] = useState('');
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const urlPage = parseInt(searchParams.get('page') || '1', 10);
  const urlQuery = searchParams.get('q') || '';
  const [searchInput, setSearchInput] = useState(urlQuery);

  const fetchDivisions = useCallback(async () => {
    setLoading(true);
    try {
      const res = await divisionsApi.getAll({ name: urlQuery, page: urlPage });
      setDivisions(res.data.divisions || []);
      setPagination(res.pagination || null);
    } catch (err) {
      toast.error('Error', err.message);
    } finally {
      setLoading(false);
    }
  }, [urlQuery, urlPage]);

  useEffect(() => {
    fetchDivisions();
  }, [fetchDivisions]);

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

  const openAddModal = () => {
    setEditingDivision(null);
    setFormName('');
    setFormError('');
    setShowFormModal(true);
  };

  const openEditModal = (division) => {
    setEditingDivision(division);
    setFormName(division.name);
    setFormError('');
    setShowFormModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formName.trim()) {
      setFormError('Nama divisi wajib diisi');
      return;
    }
    setSaving(true);
    setFormError('');
    try {
      if (editingDivision) {
        await divisionsApi.update(editingDivision.id, { name: formName.trim() });
        toast.success('Berhasil', 'Divisi berhasil diubah');
      } else {
        await divisionsApi.create({ name: formName.trim() });
        toast.success('Berhasil', 'Divisi berhasil ditambahkan');
      }
      setShowFormModal(false);
      fetchDivisions();
    } catch (err) {
      if (err.errors?.name) setFormError(err.errors.name[0]);
      else setFormError(err.message);
      toast.error('Error', err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingDivision) return;
    try {
      await divisionsApi.delete(deletingDivision.id);
      toast.success('Berhasil', 'Divisi berhasil dihapus');
      setDeletingDivision(null);
      fetchDivisions();
    } catch (err) {
      toast.error('Error', err.message);
    }
  };

  const totalItems = pagination?.total || divisions.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Divisi</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{totalItems} divisi total</p>
        </div>
        <Button onClick={openAddModal}>
          <Plus size={16} />
          Tambah Divisi
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Cari divisi..."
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
        <Card><Card.Body className="p-0"><SkeletonTable rows={5} cols={3} /></Card.Body></Card>
      ) : (
        <>
          {/* Desktop */}
          <div className="hidden md:block">
            <Card>
              <Card.Body className="p-0">
                {divisions.length === 0 ? (
                  <div className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">Tidak ada divisi ditemukan.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-gray-100 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-800/30">
                        <tr>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Nama Divisi</th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Tanggal Dibuat</th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                        {divisions.map((div) => (
                          <tr key={div.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                            <td className="whitespace-nowrap px-4 py-3 font-medium text-gray-900 dark:text-white">{div.name}</td>
                            <td className="whitespace-nowrap px-4 py-3 text-gray-500 dark:text-gray-400">
                              {new Date(div.created_at).toLocaleDateString('id-ID')}
                            </td>
                            <td className="whitespace-nowrap px-4 py-3 text-right">
                              <div className="flex items-center justify-end gap-1">
                                <button
                                  onClick={() => openEditModal(div)}
                                  className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600
                                    dark:hover:bg-gray-800 dark:hover:text-gray-300 transition-colors"
                                >
                                  <Pencil size={15} />
                                </button>
                                <button
                                  onClick={() => setDeletingDivision(div)}
                                  className="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500
                                    dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors"
                                >
                                  <Trash2 size={15} />
                                </button>
                              </div>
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

          {/* Mobile */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {divisions.length === 0 ? (
              <div className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">Tidak ada divisi.</div>
            ) : divisions.map((div) => (
              <div key={div.id} className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{div.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(div.created_at).toLocaleDateString('id-ID')}
                    </p>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => openEditModal(div)}
                      className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300 transition-colors">
                      <Pencil size={15} />
                    </button>
                    <button onClick={() => setDeletingDivision(div)}
                      className="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors">
                      <Trash2 size={15} />
                    </button>
                  </div>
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

      {/* Form Modal */}
      <Modal isOpen={showFormModal} onClose={() => setShowFormModal(false)}
        title={editingDivision ? 'Edit Divisi' : 'Tambah Divisi'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Nama Divisi"
            value={formName}
            onChange={(e) => { setFormName(e.target.value); setFormError(''); }}
            error={formError}
            placeholder="Contoh: Backend, Frontend, DevOps"
            autoFocus
            required
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" type="button" onClick={() => setShowFormModal(false)}>Batal</Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Menyimpan...' : editingDivision ? 'Simpan' : 'Tambah'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deletingDivision} onClose={() => setDeletingDivision(null)} title="Hapus Divisi">
        <div className="space-y-4">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Yakin ingin menghapus divisi <span className="font-semibold">{deletingDivision?.name}</span>?
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setDeletingDivision(null)}>Batal</Button>
            <Button variant="danger" onClick={handleDelete}>Hapus</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
