import { useState, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Plus, Download, Pencil, Trash2, CheckSquare, Square, X } from 'lucide-react';
import { useToast } from '../hooks/useToast';
import { employeesApi, divisionsApi } from '../api';
import { BACKEND_URL } from '../api/config';
import { Card, Button, Modal, Input } from '../components/ui';
import Pagination from '../components/users/Pagination';
import { SkeletonTable, SkeletonCard } from '../components/ui/Skeleton';

// Employee Form Modal
function EmployeeFormModal({ isOpen, onClose, onSuccess, initialData, divisions }) {
  const isEdit = !!initialData;
  const [form, setForm] = useState({ name: '', phone: '', division: '', position: '' });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name || '',
        phone: initialData.phone || '',
        division: initialData.division?.id || '',
        position: initialData.position || '',
      });
      setImagePreview(initialData.image ? `${BACKEND_URL}${initialData.image}` : null);
    } else {
      setForm({ name: '', phone: '', division: '', position: '' });
      setImagePreview(null);
    }
    setImage(null);
    setErrors({});
  }, [initialData, isOpen]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});

    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('phone', form.phone);
    formData.append('division', form.division);
    formData.append('position', form.position);
    if (image) formData.append('image', image);

    try {
      if (isEdit) {
        await employeesApi.update(initialData.id, formData);
        toast.success('Berhasil', 'Data karyawan berhasil diubah');
      } else {
        await employeesApi.create(formData);
        toast.success('Berhasil', 'Data karyawan berhasil ditambahkan');
      }
      onSuccess();
      onClose();
    } catch (err) {
      if (err.errors) setErrors(err.errors);
      toast.error('Error', err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? 'Edit Karyawan' : 'Tambah Karyawan'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Foto</label>
          <div className="flex items-center gap-4">
            {imagePreview && (
              <img src={imagePreview} alt="Preview" className="h-16 w-16 rounded-lg object-cover border border-gray-200 dark:border-gray-700" />
            )}
            <input
              type="file"
              accept="image/jpeg,image/png,image/jpg,image/gif"
              onChange={handleImageChange}
              className="text-sm text-gray-500 file:mr-3 file:rounded-md file:border-0 file:bg-primary-50 file:px-3 file:py-1.5
                file:text-sm file:font-medium file:text-primary-600 hover:file:bg-primary-100
                dark:text-gray-400 dark:file:bg-primary-900/20 dark:file:text-primary-400"
            />
          </div>
          {errors.image && <p className="mt-1 text-xs text-red-500">{errors.image[0]}</p>}
        </div>

        <Input label="Nama" value={form.name} onChange={handleChange('name')}
          error={errors.name?.[0]} placeholder="Nama lengkap" required />
        <Input label="No. Telepon" value={form.phone} onChange={handleChange('phone')}
          error={errors.phone?.[0]} placeholder="081234567890" required />

        {/* Division Select */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Divisi</label>
          <select
            value={form.division}
            onChange={handleChange('division')}
            required
            className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm
              text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
              focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400"
          >
            <option value="">Pilih divisi...</option>
            {divisions.map((d) => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
          {errors.division && <p className="mt-1 text-xs text-red-500">{errors.division[0]}</p>}
        </div>

        <Input label="Posisi" value={form.position} onChange={handleChange('position')}
          error={errors.position?.[0]} placeholder="Senior Developer" required />

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" type="button" onClick={onClose}>Batal</Button>
          <Button type="submit" disabled={saving}>{saving ? 'Menyimpan...' : isEdit ? 'Simpan' : 'Tambah'}</Button>
        </div>
      </form>
    </Modal>
  );
}

export default function EmployeesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const toast = useToast();

  const [employees, setEmployees] = useState([]);
  const [divisions, setDivisions] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modal states
  const [showFormModal, setShowFormModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [deletingEmployee, setDeletingEmployee] = useState(null);

  // Bulk selection
  const [selectedIds, setSelectedIds] = useState([]);
  const [bulkDeleting, setBulkDeleting] = useState(false);

  const urlPage = parseInt(searchParams.get('page') || '1', 10);
  const urlQuery = searchParams.get('q') || '';
  const urlDivision = searchParams.get('division_id') || '';
  const [searchInput, setSearchInput] = useState(urlQuery);

  // Fetch all divisions for filter & form
  useEffect(() => {
    const fetchDivisions = async () => {
      try {
        // Fetch all divisions (no pagination limit needed for dropdown)
        const res = await divisionsApi.getAll({ page: 1 });
        let allDivisions = res.data.divisions || [];
        // If there are more pages, fetch them
        if (res.pagination && res.pagination.last_page > 1) {
          for (let p = 2; p <= res.pagination.last_page; p++) {
            const r = await divisionsApi.getAll({ page: p });
            allDivisions = [...allDivisions, ...(r.data.divisions || [])];
          }
        }
        setDivisions(allDivisions);
      } catch {
        // Silently fail - divisions will be empty
      }
    };
    fetchDivisions();
  }, []);

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const res = await employeesApi.getAll({
        name: urlQuery,
        division_id: urlDivision,
        page: urlPage,
      });
      setEmployees(res.data.employees || []);
      setPagination(res.pagination || null);
      setSelectedIds([]);
    } catch (err) {
      toast.error('Error', err.message);
    } finally {
      setLoading(false);
    }
  }, [urlQuery, urlDivision, urlPage]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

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

  const handleDivisionFilter = useCallback(
    (value) => {
      updateParams({ division_id: value, page: '1' });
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

  const handleDelete = async () => {
    if (!deletingEmployee) return;
    try {
      await employeesApi.delete(deletingEmployee.id);
      toast.success('Berhasil', 'Karyawan berhasil dihapus');
      setDeletingEmployee(null);
      fetchEmployees();
    } catch (err) {
      toast.error('Error', err.message);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    setBulkDeleting(true);
    try {
      await employeesApi.bulkDelete(selectedIds);
      toast.success('Berhasil', `${selectedIds.length} karyawan berhasil dihapus`);
      setSelectedIds([]);
      fetchEmployees();
    } catch (err) {
      toast.error('Error', err.message);
    } finally {
      setBulkDeleting(false);
    }
  };

  const handleExport = async () => {
    try {
      await employeesApi.exportCSV({ name: urlQuery, division_id: urlDivision });
      toast.success('Berhasil', 'Data karyawan berhasil diexport');
    } catch (err) {
      toast.error('Error', 'Gagal export CSV');
    }
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === employees.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(employees.map((e) => e.id));
    }
  };

  const openAdd = () => {
    setEditingEmployee(null);
    setShowFormModal(true);
  };

  const openEdit = (emp) => {
    setEditingEmployee(emp);
    setShowFormModal(true);
  };

  const totalItems = pagination?.total || employees.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Karyawan</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{totalItems} karyawan total</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={handleExport}>
            <Download size={16} />
            <span className="hidden sm:inline">Export</span>
          </Button>
          <Button onClick={openAdd}>
            <Plus size={16} />
            Tambah
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Cari karyawan..."
            value={searchInput}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-4 text-sm
              text-gray-900 placeholder-gray-400 transition-colors
              focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400
              dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-500"
          />
        </div>
        <select
          value={urlDivision}
          onChange={(e) => handleDivisionFilter(e.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900
            dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400"
        >
          <option value="">Semua Divisi</option>
          {divisions.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
      </div>

      {/* Bulk Actions */}
      {selectedIds.length > 0 && (
        <div className="flex items-center gap-3 rounded-lg border border-primary-200 bg-primary-50 px-4 py-2.5
          dark:border-primary-800 dark:bg-primary-900/20">
          <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
            {selectedIds.length} dipilih
          </span>
          <Button variant="danger" size="sm" onClick={handleBulkDelete} disabled={bulkDeleting}>
            <Trash2 size={14} />
            {bulkDeleting ? 'Menghapus...' : 'Hapus Terpilih'}
          </Button>
          <button onClick={() => setSelectedIds([])} className="ml-auto text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            <X size={16} />
          </button>
        </div>
      )}

      {/* Content */}
      {loading ? (
        <Card><Card.Body className="p-0"><SkeletonTable rows={5} cols={5} /></Card.Body></Card>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block">
            <Card>
              <Card.Body className="p-0">
                {employees.length === 0 ? (
                  <div className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">Tidak ada karyawan ditemukan.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-gray-100 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-800/30">
                        <tr>
                          <th className="px-4 py-3 w-10">
                            <button onClick={toggleSelectAll} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                              {selectedIds.length === employees.length && employees.length > 0 ? <CheckSquare size={16} /> : <Square size={16} />}
                            </button>
                          </th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Karyawan</th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Telepon</th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Divisi</th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Posisi</th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                        {employees.map((emp) => (
                          <tr key={emp.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                            <td className="px-4 py-3">
                              <button onClick={() => toggleSelect(emp.id)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                {selectedIds.includes(emp.id) ? <CheckSquare size={16} className="text-primary-500" /> : <Square size={16} />}
                              </button>
                            </td>
                            <td className="whitespace-nowrap px-4 py-3">
                              <div className="flex items-center gap-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden shrink-0">
                                  {emp.image ? (
                                    <img src={`${BACKEND_URL}${emp.image}`} alt={emp.name} className="h-full w-full object-cover" />
                                  ) : (
                                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">{emp.name.charAt(0)}</span>
                                  )}
                                </div>
                                <span className="font-medium text-gray-900 dark:text-white">{emp.name}</span>
                              </div>
                            </td>
                            <td className="whitespace-nowrap px-4 py-3 text-gray-500 dark:text-gray-400">{emp.phone}</td>
                            <td className="whitespace-nowrap px-4 py-3">
                              <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                                {emp.division?.name}
                              </span>
                            </td>
                            <td className="whitespace-nowrap px-4 py-3 text-gray-500 dark:text-gray-400">{emp.position}</td>
                            <td className="whitespace-nowrap px-4 py-3 text-right">
                              <div className="flex items-center justify-end gap-1">
                                <button onClick={() => openEdit(emp)}
                                  className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300 transition-colors">
                                  <Pencil size={15} />
                                </button>
                                <button onClick={() => setDeletingEmployee(emp)}
                                  className="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors">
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

          {/* Mobile Cards */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {employees.length === 0 ? (
              <div className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">Tidak ada karyawan.</div>
            ) : employees.map((emp) => (
              <div key={emp.id} className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden shrink-0">
                      {emp.image ? (
                        <img src={`${BACKEND_URL}${emp.image}`} alt={emp.name} className="h-full w-full object-cover" />
                      ) : (
                        <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">{emp.name.charAt(0)}</span>
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{emp.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{emp.position}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    <button onClick={() => toggleSelect(emp.id)}
                      className="rounded-md p-1.5 text-gray-400 hover:text-primary-500 transition-colors">
                      {selectedIds.includes(emp.id) ? <CheckSquare size={15} className="text-primary-500" /> : <Square size={15} />}
                    </button>
                    <button onClick={() => openEdit(emp)}
                      className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300 transition-colors">
                      <Pencil size={15} />
                    </button>
                    <button onClick={() => setDeletingEmployee(emp)}
                      className="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-2 text-xs">
                  <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 font-medium text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                    {emp.division?.name}
                  </span>
                  <span className="text-gray-400 dark:text-gray-500">{emp.phone}</span>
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

      {/* Employee Form Modal */}
      <EmployeeFormModal
        isOpen={showFormModal}
        onClose={() => { setShowFormModal(false); setEditingEmployee(null); }}
        onSuccess={fetchEmployees}
        initialData={editingEmployee}
        divisions={divisions}
      />

      {/* Delete Confirm */}
      <Modal isOpen={!!deletingEmployee} onClose={() => setDeletingEmployee(null)} title="Hapus Karyawan">
        <div className="space-y-4">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Yakin ingin menghapus karyawan <span className="font-semibold">{deletingEmployee?.name}</span>?
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setDeletingEmployee(null)}>Batal</Button>
            <Button variant="danger" onClick={handleDelete}>Hapus</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
