import React, { useEffect, useState } from 'react';
import { supabase } from '../utils/supabase';
import { Activity, TrendingUp, Users, MousePointerClick, Calendar, ExternalLink } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';

interface Stats {
  totalClicks: number;
  uniqueGclids: number;
  firstClick: string | null;
  lastClick: string | null;
  daysActive: number | null;
}

interface DailyStats {
  date: string;
  clicks_per_day: number;
}

interface TopDestination {
  destination_url: string;
  total_clicks: number;
}

const Analytics: React.FC = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [dailyStats, setDailyStats] = useState<DailyStats[]>([]);
  const [topDestinations, setTopDestinations] = useState<TopDestination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);

      const [statsResult, dailyResult, topResult] = await Promise.all([
        supabase.rpc('get_redirect_stats'),
        supabase.rpc('get_daily_stats'),
        supabase.rpc('get_top_destinations')
      ]);

      if (statsResult.error) throw statsResult.error;
      if (dailyResult.error) throw dailyResult.error;
      if (topResult.error) throw topResult.error;

      if (statsResult.data && statsResult.data.length > 0) {
        setStats(statsResult.data[0]);
      }
      setDailyStats(dailyResult.data || []);
      setTopDestinations(topResult.data || []);
    } catch (err) {
      console.error('Error fetching analytics:', err);
      setError(err instanceof Error ? err.message : 'Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMaxClicks = () => {
    if (dailyStats.length === 0) return 1;
    return Math.max(...dailyStats.map(d => d.clicks_per_day));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <Navigation currentPage="analytics" onNavigate={() => {}} />
        <div className="container mx-auto px-4 py-24">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Navigation currentPage="analytics" onNavigate={() => {}} />

      <main className="container mx-auto px-4 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900 mb-2">Аналитика и статистика</h1>
            <p className="text-slate-600">Мониторинг использования ресурсов и активности пользователей</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <MousePointerClick className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <h3 className="text-sm font-medium text-slate-600 mb-1">Всего кликов</h3>
              <p className="text-3xl font-bold text-slate-900">{stats?.totalClicks.toLocaleString() || 0}</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <h3 className="text-sm font-medium text-slate-600 mb-1">Уникальные переходы</h3>
              <p className="text-3xl font-bold text-slate-900">{stats?.uniqueGclids.toLocaleString() || 0}</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-orange-100 rounded-lg">
                  <Calendar className="w-6 h-6 text-orange-600" />
                </div>
              </div>
              <h3 className="text-sm font-medium text-slate-600 mb-1">Дней активности</h3>
              <p className="text-3xl font-bold text-slate-900">{stats?.daysActive?.toFixed(0) || 0}</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Activity className="w-6 h-6 text-purple-600" />
                </div>
              </div>
              <h3 className="text-sm font-medium text-slate-600 mb-1">Средний CTR/день</h3>
              <p className="text-3xl font-bold text-slate-900">
                {stats?.daysActive && stats.daysActive > 0
                  ? (stats.totalClicks / stats.daysActive).toFixed(1)
                  : '0'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900">Активность по дням</h2>
                <TrendingUp className="w-5 h-5 text-slate-400" />
              </div>

              {dailyStats.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  Нет данных за последние 30 дней
                </div>
              ) : (
                <div className="space-y-3">
                  {dailyStats.slice(0, 10).map((day) => (
                    <div key={day.date} className="flex items-center justify-between">
                      <span className="text-sm text-slate-600 w-32">
                        {new Date(day.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })}
                      </span>
                      <div className="flex-1 mx-4">
                        <div className="bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-500"
                            style={{ width: `${(day.clicks_per_day / getMaxClicks()) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-slate-900 w-16 text-right">
                        {day.clicks_per_day}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900">Популярные направления</h2>
                <ExternalLink className="w-5 h-5 text-slate-400" />
              </div>

              {topDestinations.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  Нет данных о переходах
                </div>
              ) : (
                <div className="space-y-4">
                  {topDestinations.slice(0, 8).map((dest, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-sm font-semibold text-slate-600">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-900 truncate font-medium">
                          {new URL(dest.destination_url).hostname}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {dest.destination_url}
                        </p>
                      </div>
                      <div className="flex-shrink-0 px-3 py-1 bg-blue-50 rounded-full">
                        <span className="text-sm font-semibold text-blue-700">
                          {dest.total_clicks}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Временная шкала</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-slate-600 mb-1">Первый клик</p>
                <p className="text-lg font-semibold text-slate-900">{formatDate(stats?.firstClick || null)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Последний клик</p>
                <p className="text-lg font-semibold text-slate-900">{formatDate(stats?.lastClick || null)}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-blue-900 mb-2">О лимитах Bolt</h3>
            <p className="text-blue-800 mb-4">
              Статистика показывает использование вашего сайта, но лимиты Bolt зависят от:
            </p>
            <ul className="space-y-2 text-blue-800">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span><strong>Build minutes</strong> - время компиляции проекта при каждом деплое</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span><strong>Bandwidth</strong> - объем переданных данных (статические файлы, картинки, шрифты)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span><strong>Number of deploys</strong> - количество деплоев в месяц</span>
              </li>
            </ul>
            <p className="text-blue-800 mt-4">
              Эти лимиты можно проверить в настройках аккаунта Bolt: <strong>Settings → Usage</strong>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Analytics;
