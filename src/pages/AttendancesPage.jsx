import { useState, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Plus, Pencil, Trash2, Calendar, BarChart3 } from 'lucide-react';
import { useToast } from '../hooks/useToast';
import { attendancesApi, employeesApi, divisionsApi } from '../api';
import { Card, Button, Modal, Input } from '../components/ui';
import Pagination from '../components/users/Pagination';
import { SkeletonTable } from '../components/ui/Skeleton';

const STATUS_OPTIONS = [
  { value: 'hadir', label: 'Hadir', color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400' },
  { value: 'izin', label: 'Izin', color: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' },
  { value: 'sakit', label: 'Sakit', color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400' },
  { value: 'alpha', label: 'Alpha', color: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400' },
];

function getStatusColor(status) {
  return STATUS_OPTIONS.find((s) => s.value === status)?.color || 'bg-gray-50 text-gray-600';
}

// Form Modal
function AttendanceFormModal({ isOpen, onClose, onSuccess, initialData, employees }) {
  const isEdit = !!initialData;
  const [form, setForm] = useState({
    employee_id: '', date: '', clock_in: '', clock_out: '', status: 'hadir', notes: '',
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const toast = useToast();

  useEffect(() => {
    if (initialData) {
      setForm({
        employee_id: initialData.employee?.id || '',
        date: initialData.date || '',
        clock_in: initialData.clock_in || '',
        clock_out: initialData.clock_out || '',
        status: initialData.status || 'hadir',
        notes: initialData.notes || '',
      });
    } else {
      const today = new Date().toISOString().split('T')[0];
      setForm({ employee_id: '', date: today, clock_in: '', clock_out: '', status: 'hadir', notes: '' });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});

    const payload = { ...form };
    if (!payload.clock_in) delete payload.clock_in;
    if (!payload.clock_out) delete payload.clock_out;
    if (!payload.notes) delete payload.notes;

    try {
      if (isEdit) {
        await attendancesApi.update(initialData.id, payload);
        toast.success('Berhasil', 'Data absensi berhasil diubah');
      } else {
        await attendancesApi.create(payload);
        toast.success('Berhasil', 'Data absensi berhasil ditambahkan');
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
    <Modal isOpen={isOpen} onClose={onClose} title={isEdit ? 'Edit Absensi' : 'Tambah Absensi'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Employee Select */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Karyawan</label>
          <select value={form.employee_id} onChange={handleChange('employee_id')} required
            className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm
              text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
              focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400">
            <option value="">Pilih karyawan...</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>{emp.name} - {emp.position}</option>
            ))}
          </select>
          {errors.employee_id && <p className="mt-1 text-xs text-red-500">{errors.employee_id[0]}</p>}
        </div>

        <Input label="Tanggal" type="date" value={form.date} onChange={handleChange('date')}
          error={errors.date?.[0]} required />

        <div className="grid grid-cols-2 gap-3">
          <Input label="Jam Masuk" type="time" value={form.clock_in} onChange={handleChange('clock_in')}
            error={errors.clock_in?.[0]} />
          <Input label="Jam Keluar" type="time" value={form.clock_out} onChange={handleChange('clock_out')}
            error={errors.clock_out?.[0]} />
        </div>

        {/* Status Select */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
          <select value={form.status} onChange={handleChange('status')} required
            className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm
              text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
              focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400">
            {STATUS_OPTIONS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
          {errors.status && <p className="mt-1 text-xs text-red-500">{errors.status[0]}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Catatan</label>
          <textarea value={form.notes} onChange={handleChange('notes')} placeholder="Opsional..."
            rows={2} maxLength={500}
            className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm
              text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
              focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400" />
          {errors.notes && <p className="mt-1 text-xs text-red-500">{errors.notes[0]}</p>}
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" type="button" onClick={onClose}>Batal</Button>
          <Button type="submit" disabled={saving}>{saving ? 'Menyimpan...' : isEdit ? 'Simpan' : 'Tambah'}</Button>
        </div>
      </form>
    </Modal>
  );
}

// Summary Modal
function SummaryModal({ isOpen, onClose }) {
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [divisionId, setDivisionId] = useState('');
  const [divisions, setDivisions] = useState([]);
  const [summaryData, setSummaryData] = useState(null);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  useEffect(() => {
    if (isOpen) {
      divisionsApi.getAll({ page: 1 }).then((res) => {
        setDivisions(res.data.divisions || []);
      }).catch(() => {});
    }
  }, [isOpen]);

  const fetchSummary = async () => {
    setLoading(true);
    try {
      const params = { month, year };
      if (divisionId) params.division_id = divisionId;
      const res = await attendancesApi.getSummary(params);
      setSummaryData(res.data);
    } catch (err) {
      toast.error('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) fetchSummary();
  }, [isOpen, month, year, divisionId]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Ringkasan Absensi Bulanan">
      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="flex-1">
            <label className="block text-xs font-medium text-gray-500 mb-1">Bulan</label>
            <select value={month} onChange={(e) => setMonth(Number(e.target.value))}
              className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm
                text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
                focus:outline-none focus:ring-2 focus:ring-primary-500/20">
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i + 1} value={i + 1}>{new Date(2000, i).toLocaleString('id-ID', { month: 'long' })}</option>
              ))}
            </select>
          </div>
          <div className="w-24">
            <label className="block text-xs font-medium text-gray-500 mb-1">Tahun</label>
            <input type="number" value={year} onChange={(e) => setYear(Number(e.target.value))} min={2020}
              className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm
                text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
                focus:outline-none focus:ring-2 focus:ring-primary-500/20" />
          </div>
          <div className="flex-1">
            <label className="block text-xs font-medium text-gray-500 mb-1">Divisi</label>
            <select value={divisionId} onChange={(e) => setDivisionId(e.target.value)}
              className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm
                text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
                focus:outline-none focus:ring-2 focus:ring-primary-500/20">
              <option value="">Semua</option>
              {divisions.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="py-8 text-center text-sm text-gray-400">Memuat...</div>
        ) : summaryData?.employees?.length > 0 ? (
          <div className="max-h-64 overflow-y-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-gray-200 dark:border-gray-700">
                <tr>
                  <th className="px-2 py-2 font-medium text-gray-500">Nama</th>
                  <th className="px-2 py-2 font-medium text-emerald-600 text-center">H</th>
                  <th className="px-2 py-2 font-medium text-blue-600 text-center">I</th>
                  <th className="px-2 py-2 font-medium text-amber-600 text-center">S</th>
                  <th className="px-2 py-2 font-medium text-red-600 text-center">A</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {summaryData.employees.map((item, i) => (
                  <tr key={i}>
                    <td className="px-2 py-2 text-gray-900 dark:text-white">
                      <div>{item.employee.name}</div>
                      <div className="text-[10px] text-gray-400">{item.employee.position}</div>
                    </td>
                    <td className="px-2 py-2 text-center text-emerald-600 font-medium">{item.summary.hadir}</td>
                    <td className="px-2 py-2 text-center text-blue-600 font-medium">{item.summary.izin}</td>
                    <td className="px-2 py-2 text-center text-amber-600 font-medium">{item.summary.sakit}</td>
                    <td className="px-2 py-2 text-center text-red-600 font-medium">{item.summary.alpha}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-8 text-center text-sm text-gray-400">Tidak ada data untuk periode ini.</div>
        )}
      </div>
    </Modal>
  );
}

export default function AttendancesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const toast = useToast();

  const [attendances, setAttendances] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [divisions, setDivisions] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);

  const [showFormModal, setShowFormModal] = useState(false);
  const [editingAttendance, setEditingAttendance] = useState(null);
  const [deletingAttendance, setDeletingAttendance] = useState(null);
  const [showSummary, setShowSummary] = useState(false);

  const urlPage = parseInt(searchParams.get('page') || '1', 10);
  const urlStatus = searchParams.get('status') || '';
  const urlEmployeeId = searchParams.get('employee_id') || '';
  const urlDivisionId = searchParams.get('division_id') || '';
  const urlFrom = searchParams.get('from') || '';
  const urlTo = searchParams.get('to') || '';

  // Fetch employees & divisions for filters
  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [empRes, divRes] = await Promise.all([
          employeesApi.getAll({ page: 1 }),
          divisionsApi.getAll({ page: 1 }),
        ]);
        let allEmployees = empRes.data.employees || [];
        if (empRes.pagination?.last_page > 1) {
          for (let p = 2; p <= empRes.pagination.last_page; p++) {
            const r = await employeesApi.getAll({ page: p });
            allEmployees = [...allEmployees, ...(r.data.employees || [])];
          }
        }
        setEmployees(allEmployees);
        setDivisions(divRes.data.divisions || []);
      } catch { }
    };
    fetchAll();
  }, []);

  const fetchAttendances = useCallback(async () => {
    setLoading(true);
    try {
      const res = await attendancesApi.getAll({
        status: urlStatus, employee_id: urlEmployeeId,
        division_id: urlDivisionId, from: urlFrom, to: urlTo, page: urlPage,
      });
      setAttendances(res.data.attendances || []);
      setPagination(res.pagination || null);
    } catch (err) {
      toast.error('Error', err.message);
    } finally {
      setLoading(false);
    }
  }, [urlStatus, urlEmployeeId, urlDivisionId, urlFrom, urlTo, urlPage]);

  useEffect(() => {
    fetchAttendances();
  }, [fetchAttendances]);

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

  const handlePageChange = useCallback(
    (page) => {
      updateParams({ page: String(page) });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [updateParams]
  );

  const handleDelete = async () => {
    if (!deletingAttendance) return;
    try {
      await attendancesApi.delete(deletingAttendance.id);
      toast.success('Berhasil', 'Data absensi berhasil dihapus');
      setDeletingAttendance(null);
      fetchAttendances();
    } catch (err) {
      toast.error('Error', err.message);
    }
  };

  const openAdd = () => { setEditingAttendance(null); setShowFormModal(true); };
  const openEdit = (att) => { setEditingAttendance(att); setShowFormModal(true); };

  const totalItems = pagination?.total || attendances.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Absensi</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{totalItems} data absensi</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setShowSummary(true)}>
            <BarChart3 size={16} />
            <span className="hidden sm:inline">Ringkasan</span>
          </Button>
          <Button onClick={openAdd}>
            <Plus size={16} />
            Tambah
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <select value={urlStatus} onChange={(e) => updateParams({ status: e.target.value, page: '1' })}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900
            dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-primary-500/20">
          <option value="">Semua Status</option>
          {STATUS_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>

        <select value={urlDivisionId} onChange={(e) => updateParams({ division_id: e.target.value, page: '1' })}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900
            dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-primary-500/20">
          <option value="">Semua Divisi</option>
          {divisions.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>

        <input type="date" value={urlFrom} onChange={(e) => updateParams({ from: e.target.value, page: '1' })}
          placeholder="Dari"
          className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900
            dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-primary-500/20" />

        <input type="date" value={urlTo} onChange={(e) => updateParams({ to: e.target.value, page: '1' })}
          placeholder="Sampai"
          className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900
            dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-primary-500/20" />
      </div>

      {/* Content */}
      {loading ? (
        <Card><Card.Body className="p-0"><SkeletonTable rows={5} cols={6} /></Card.Body></Card>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block">
            <Card>
              <Card.Body className="p-0">
                {attendances.length === 0 ? (
                  <div className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">Tidak ada data absensi.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-gray-100 bg-gray-50/50 dark:border-gray-800 dark:bg-gray-800/30">
                        <tr>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Karyawan</th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Tanggal</th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Jam Masuk</th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Jam Keluar</th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Status</th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400">Catatan</th>
                          <th className="px-4 py-3 font-medium text-gray-500 dark:text-gray-400 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                        {attendances.map((att) => (
                          <tr key={att.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                            <td className="whitespace-nowrap px-4 py-3">
                              <div>
                                <p className="font-medium text-gray-900 dark:text-white">{att.employee?.name}</p>
                                <p className="text-xs text-gray-400">{att.employee?.division?.name}</p>
                              </div>
                            </td>
                            <td className="whitespace-nowrap px-4 py-3 text-gray-500 dark:text-gray-400">
                              {new Date(att.date).toLocaleDateString('id-ID')}
                            </td>
                            <td className="whitespace-nowrap px-4 py-3 text-gray-500 dark:text-gray-400">{att.clock_in || '-'}</td>
                            <td className="whitespace-nowrap px-4 py-3 text-gray-500 dark:text-gray-400">{att.clock_out || '-'}</td>
                            <td className="whitespace-nowrap px-4 py-3">
                              <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium capitalize ${getStatusColor(att.status)}`}>
                                {att.status}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-gray-500 dark:text-gray-400 max-w-[200px] truncate">{att.notes || '-'}</td>
                            <td className="whitespace-nowrap px-4 py-3 text-right">
                              <div className="flex items-center justify-end gap-1">
                                <button onClick={() => openEdit(att)}
                                  className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300 transition-colors">
                                  <Pencil size={15} />
                                </button>
                                <button onClick={() => setDeletingAttendance(att)}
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
            {attendances.length === 0 ? (
              <div className="py-12 text-center text-sm text-gray-500 dark:text-gray-400">Tidak ada data absensi.</div>
            ) : attendances.map((att) => (
              <div key={att.id} className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{att.employee?.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{att.employee?.division?.name} - {att.employee?.position}</p>
                  </div>
                  <div className="flex gap-0.5">
                    <button onClick={() => openEdit(att)}
                      className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300 transition-colors">
                      <Pencil size={15} />
                    </button>
                    <button onClick={() => setDeletingAttendance(att)}
                      className="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition-colors">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-2 text-xs">
                  <span className={`inline-flex items-center rounded-md px-2 py-0.5 font-medium capitalize ${getStatusColor(att.status)}`}>
                    {att.status}
                  </span>
                  <span className="text-gray-400">{new Date(att.date).toLocaleDateString('id-ID')}</span>
                  {att.clock_in && <span className="text-gray-400">{att.clock_in} - {att.clock_out || '?'}</span>}
                </div>
                {att.notes && <p className="mt-1 text-xs text-gray-400 truncate">{att.notes}</p>}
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

      {/* Attendance Form */}
      <AttendanceFormModal
        isOpen={showFormModal}
        onClose={() => { setShowFormModal(false); setEditingAttendance(null); }}
        onSuccess={fetchAttendances}
        initialData={editingAttendance}
        employees={employees}
      />

      {/* Summary Modal */}
      <SummaryModal isOpen={showSummary} onClose={() => setShowSummary(false)} />

      {/* Delete Confirm */}
      <Modal isOpen={!!deletingAttendance} onClose={() => setDeletingAttendance(null)} title="Hapus Absensi">
        <div className="space-y-4">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Yakin ingin menghapus data absensi <span className="font-semibold">{deletingAttendance?.employee?.name}</span> pada tanggal{' '}
            <span className="font-semibold">{deletingAttendance?.date}</span>?
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setDeletingAttendance(null)}>Batal</Button>
            <Button variant="danger" onClick={handleDelete}>Hapus</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
