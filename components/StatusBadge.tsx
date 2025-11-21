import React from 'react';
import { ClientStatus, Language } from '../types';
import { translations } from '../translations';
import { Loader2, Wifi, WifiOff, QrCode, CheckCircle2 } from 'lucide-react';

interface StatusBadgeProps {
  status: ClientStatus;
  language: Language;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, language }) => {
  const t = translations[language].status[status];

  const getStatusStyles = () => {
    switch (status) {
      case ClientStatus.INITIALIZING:
        return { color: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20', icon: <Loader2 className="animate-spin" size={16} /> };
      case ClientStatus.QR_READY:
        return { color: 'bg-purple-500/10 text-purple-400 border-purple-500/20', icon: <QrCode size={16} /> };
      case ClientStatus.AUTHENTICATING:
        return { color: 'bg-blue-500/10 text-blue-400 border-blue-500/20', icon: <Loader2 className="animate-spin" size={16} /> };
      case ClientStatus.READY:
        return { color: 'bg-green-500/10 text-green-400 border-green-500/20', icon: <Wifi size={16} /> };
      case ClientStatus.DISCONNECTED:
      default:
        return { color: 'bg-red-500/10 text-red-400 border-red-500/20', icon: <WifiOff size={16} /> };
    }
  };

  const styles = getStatusStyles();

  return (
    <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-full border ${styles.color} transition-all duration-300`}>
      {styles.icon}
      <span className="text-xs font-semibold uppercase tracking-wider">{t.text}</span>
    </div>
  );
};
