import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Clock, Filter } from 'lucide-react';
import { activityLogsApi } from '../api';
import { Card } from '../components/ui';
import Pagination from '../components/users/Pagination';
import { SkeletonTable } from '../components/ui/Skeleton';
import { useToast } from '../hooks/useToast';

function timeAgo(dateString) {
  const seconds = Math.floor((Date.now() - new Date(dateString).getTime()) / 1000);
  if (seconds < 60) return 'baru saja';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} menit lalu`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.floor(hours / 24);
  return `${days} hari lalu`;
}

const actionColors = {
  created: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400',
  updated: 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
  deleted: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400',
  login: 'bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400',
  logout: 'bg-slate-50 text-slate-600 dark:bg-slate-900/20 dark:text-slate-400',
  exported: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-900/20 dark:text-cyan-400',
};

function getActionColor(action) {
  const key = Object.keys(actionColors).find((k) => action?.toLowerCase().includes(k));
  return actionColors[key] || 'bg-gray-50 text-gray-600 dark:bg-gray-800 dark:text-gray-400';
}

export default function ActivityPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const toast = useToast();

  const [logs, setLogs] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);

  const urlPage = parseInt(searchParams.get('page') || '1', 10);
  const urlAction = searchParams.get('action') || '';
  const urlModelType = searchParams.get('model_type') || '';
  const urlFrom = searchParams.get('from') || '';
  const urlTo = searchParams.get('to') || '';

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await activityLogsApi.getAll({
        page: urlPage, action: urlAction, model_type: urlModelType,
        from: urlFrom, to: urlTo,
      });
      setLogs(res.data.activity_logs || []);
      setPagination(res.pagination || null);
    } catch (err) {
      toast.error('Error', err.message);
    } finally {
      setLoading(false);
    }
  }, [urlPage, urlAction, urlModelType, urlFrom, urlTo]);

  useEffect(() => { fetchLogs(); }, [fetchLogs]);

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

  const totalItems = pagination?.total || logs.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Activity Log</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {totalItems} log aktivitas sistem
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <select value={urlAction} onChange={(e) => updateParams({ action: e.target.value, page: '1' })}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900
            dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-primary-500/20">
          <option value="">Semua Aksi</option>
          <option value="created">Created</option>
          <option value="updated">Updated</option>
          <option value="deleted">Deleted</option>
          <option value="login">Login</option>
          <option value="logout">Logout</option>
          <option value="exported">Exported</option>
        </select>

        <select value={urlModelType} onChange={(e) => updateParams({ model_type: e.target.value, page: '1' })}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900
            dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-primary-500/20">
          <option value="">Semua Model</option>
          <option value="Employee">Employee</option>
          <option value="Division">Division</option>
          <option value="Attendance">Attendance</option>
          <option value="User">User</option>
        </select>

        <input type="date" value={urlFrom} onChange={(e) => updateParams({ from: e.target.value, page: '1' })}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900
            dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-primary-500/20" />

        <input type="date" value={urlTo} onChange={(e) => updateParams({ to: e.target.value, page: '1' })}
          className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900
            dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
            focus:outline-none focus:ring-2 focus:ring-primary-500/20" />
      </div>

      {/* Content */}
      {loading ? (
        <Card><Card.Body className="p-0"><SkeletonTable rows={8} cols={4} /></Card.Body></Card>
      ) : logs.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 dark:border-gray-700 py-16 text-center">
          <Clock size={40} className="mx-auto text-gray-300 dark:text-gray-600 mb-3" />
          <p className="text-gray-500 dark:text-gray-400 font-medium">Belum ada aktivitas</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
            Semua aktivitas sistem akan tampil di sini.
          </p>
        </div>
      ) : (
        <Card>
          <Card.Body className="p-0">
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {logs.map((log) => (
                <div key={log.id}
                  className="flex items-start gap-3 px-4 py-3 sm:px-5 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                  <div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[10px] font-bold ${getActionColor(log.action)}`}>
                    {log.action?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {log.action}
                      {log.model_type && (
                        <span className="ml-1.5 text-xs font-normal text-gray-400 dark:text-gray-500">{log.model_type}</span>
                      )}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                      {log.description}
                    </p>
                    {log.user && (
                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                        oleh {log.user.name} &middot; {log.ip_address}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 text-xs text-gray-400 dark:text-gray-500 mt-0.5 tabular-nums">
                    {timeAgo(log.created_at)}
                  </span>
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>
      )}

      {/* Pagination */}
      {pagination && (
        <Pagination
          currentPage={pagination.current_page}
          totalItems={pagination.total}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
