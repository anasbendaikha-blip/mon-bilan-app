import { useAppStore } from '@/store/useAppStore';
import { Clock, AlertTriangle } from 'lucide-react';

export function Timer() {
  const { timerSeconds } = useAppStore();

  const minutes = Math.floor(timerSeconds / 60);
  const seconds = timerSeconds % 60;
  const targetSeconds = 15 * 60; // 15 minutes
  const progress = (timerSeconds / targetSeconds) * 100;

  const getStatus = () => {
    if (timerSeconds >= targetSeconds) return 'overtime';
    if (timerSeconds >= 12 * 60) return 'warning';
    if (timerSeconds >= 7 * 60) return 'caution';
    return 'good';
  };

  const status = getStatus();

  const statusColors = {
    good: 'bg-emerald-500',
    caution: 'bg-yellow-500',
    warning: 'bg-orange-500',
    overtime: 'bg-red-500',
  };

  const statusTexts = {
    good: 'Dans les temps',
    caution: 'Attention (7 min)',
    warning: 'Alerte (12 min)',
    overtime: 'Temps dépassé !',
  };

  return (
    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 min-w-[200px]">
      <div className="flex items-center gap-2 mb-2">
        {status === 'overtime' ? (
          <AlertTriangle className="w-5 h-5" />
        ) : (
          <Clock className="w-5 h-5" />
        )}
        <span className="text-sm font-medium">{statusTexts[status]}</span>
      </div>

      <div className="flex items-baseline gap-1 mb-2">
        <span className="text-3xl font-bold">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </span>
        <span className="text-sm opacity-80">/ 15:00</span>
      </div>

      <div className="w-full bg-white/30 rounded-full h-2 overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${statusColors[status]}`}
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
    </div>
  );
}
