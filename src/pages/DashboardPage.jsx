import { useMemo, useState, useEffect } from 'react';
import { Users, Building2, UserPlus, TrendingUp } from 'lucide-react';
import { Card } from '../components/ui';
import { useAuth } from '../hooks/useAuth';
import { dashboardApi } from '../api';
import { BACKEND_URL } from '../api/config';
import { SkeletonStats } from '../components/ui/Skeleton';

const statCards = [
  { key: 'total_employees', label: 'Total Karyawan', icon: Users, accent: 'border-l-blue-500' },
  { key: 'total_divisions', label: 'Total Divisi', icon: Building2, accent: 'border-l-emerald-500' },
];

// Pure CSS bar chart component
function BarChart({ data, maxValue }) {
  return (
    <div className="flex items-end gap-3 sm:gap-4 h-44">
      {data.map((item) => {
        const heightPercent = maxValue > 0 ? (item.value / maxValue) * 100 : 0;
        return (
          <div key={item.label} className="flex flex-1 flex-col items-center gap-1.5">
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
              {item.value}
            </span>
            <div className="relative w-full flex-1 flex items-end">
              <div
                className={`w-full rounded-sm transition-all duration-700 ease-out ${item.color}`}
                style={{ height: `${heightPercent}%`, minHeight: item.value > 0 ? '4px' : '0' }}
              />
            </div>
            <span className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-500 text-center leading-tight">
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// Pure CSS donut chart component
function DonutChart({ segments, size = 128 }) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  let cumulative = 0;

  const gradientParts = segments.map((seg) => {
    const start = (cumulative / total) * 360;
    cumulative += seg.value;
    const end = (cumulative / total) * 360;
    return `${seg.color} ${start}deg ${end}deg`;
  });

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <div
          className="rounded-full"
          style={{
            width: size,
            height: size,
            background: `conic-gradient(${gradientParts.join(', ')})`,
            WebkitMask: `radial-gradient(circle, transparent 55%, black 56%)`,
            mask: `radial-gradient(circle, transparent 55%, black 56%)`,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-gray-700 dark:text-gray-300">{total}</span>
        </div>
      </div>
      <div className="flex gap-4">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: seg.color }} />
            {seg.label} ({seg.value})
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const res = await dashboardApi.getStats();
        setDashboardData(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  // Division distribution for bar chart
  const divisionData = useMemo(() => {
    if (!dashboardData?.employees_per_division) return [];
    const colors = ['bg-blue-500', 'bg-emerald-500', 'bg-violet-500', 'bg-amber-500', 'bg-rose-500', 'bg-cyan-500'];
    return dashboardData.employees_per_division.map((div, i) => ({
      label: div.name,
      value: div.total_employees,
      color: colors[i % colors.length],
    }));
  }, [dashboardData]);

  const maxDivValue = Math.max(...divisionData.map((d) => d.value), 1);

  // Donut chart for divisions
  const divisionSegments = useMemo(() => {
    if (!dashboardData?.employees_per_division) return [];
    const segColors = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#f43f5e', '#06b6d4'];
    return dashboardData.employees_per_division.map((div, i) => ({
      label: div.name,
      value: div.total_employees,
      color: segColors[i % segColors.length],
    }));
  }, [dashboardData]);

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome back, {user?.name}
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Here&apos;s what&apos;s happening with your employees today.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
          {error}
        </div>
      )}

      {/* Stats */}
      {loading ? (
        <SkeletonStats />
      ) : dashboardData ? (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.key} className={`rounded-lg border border-gray-200 bg-white p-4 border-l-[3px] ${card.accent}
                dark:border-gray-800 dark:bg-gray-900 dark:border-l-[3px] animate-fade-in-up`}>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">{card.label}</p>
                  <Icon size={16} className="text-gray-400 dark:text-gray-500" />
                </div>
                <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
                  {dashboardData[card.key] ?? 0}
                </p>
              </div>
            );
          })}
        </div>
      ) : null}

      {/* Charts Row */}
      {!loading && dashboardData && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Division Distribution Bar Chart */}
          <Card>
            <Card.Header>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wide">
                Karyawan per Divisi
              </h2>
            </Card.Header>
            <Card.Body>
              <BarChart data={divisionData} maxValue={maxDivValue} />
            </Card.Body>
          </Card>

          {/* Division Donut Chart */}
          <Card>
            <Card.Header>
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wide">
                Distribusi Divisi
              </h2>
            </Card.Header>
            <Card.Body className="flex items-center justify-center py-8">
              <DonutChart segments={divisionSegments} />
            </Card.Body>
          </Card>
        </div>
      )}

      {/* Recent Employees */}
      {!loading && dashboardData?.recent_employees && (
        <Card>
          <Card.Header>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wide">
              Karyawan Terbaru
            </h2>
          </Card.Header>
          <Card.Body className="p-0">
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {dashboardData.recent_employees.map((emp) => (
                <div key={emp.id} className="flex items-center gap-3 px-4 py-2.5 sm:px-5 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                    {emp.image ? (
                      <img src={`${BACKEND_URL}${emp.image}`} alt={emp.name} className="h-full w-full object-cover" />
                    ) : (
                      <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">
                        {emp.name.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{emp.name}</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 truncate">{emp.position} - {emp.division}</p>
                  </div>
                  <span className="text-xs text-gray-400 dark:text-gray-500 shrink-0">
                    {new Date(emp.created_at).toLocaleDateString('id-ID')}
                  </span>
                </div>
              ))}
              {dashboardData.recent_employees.length === 0 && (
                <div className="py-10 text-center text-sm text-gray-400 dark:text-gray-500">
                  Belum ada karyawan
                </div>
              )}
            </div>
          </Card.Body>
        </Card>
      )}
    </div>
  );
}
