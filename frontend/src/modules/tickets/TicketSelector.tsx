import React from 'react';
import { type Ticket } from '../../hooks/useTickets';
import { AlertCircle, Clock, CheckCircle, Shield } from 'lucide-react';
import { GlassButton } from '../../components/ui/GlassButton';

interface TicketSelectorProps {
  tickets: Ticket[];
  selectedTicketId: string | null;
  onSelectTicket: (id: string) => void;
  role: 'CLIENT' | 'SUPPORT';
  onUpdateStatus: (id: string, status: Ticket['status'], operator: string) => Promise<void>;
}

export const TicketSelector: React.FC<TicketSelectorProps> = ({
  tickets,
  selectedTicketId,
  onSelectTicket,
  role,
  onUpdateStatus
}) => {
  const getStatusIcon = (status: Ticket['status']) => {
    switch (status) {
      case 'OPEN': return <AlertCircle className="w-4 h-4 text-amber-500" />;
      case 'IN_PROGRESS': return <Clock className="w-4 h-4 text-neon-cyan animate-pulse" />;
      case 'TESTING': return <Shield className="w-4 h-4 text-indigo-500" />;
      case 'RESOLVED': return <CheckCircle className="w-4 h-4 text-emerald-500" />;
    }
  };

  const getSeverityBadge = (severity: Ticket['severity']) => {
    const classes = {
      URGENT: 'bg-[#FF007A]/10 text-[#FF007A] border-[#FF007A]/35 shadow-[0_0_8px_rgba(255,0,122,0.15)]',
      MEDIUM: 'bg-amber-500/10 text-amber-500 border-amber-500/35 shadow-[0_0_8px_rgba(245,158,11,0.15)]',
      LOW: 'bg-[#00F0FF]/10 text-[#007A87] border-[#00F0FF]/35'
    };
    return (
      <span className={`text-[9px] px-2.5 py-0.5 font-bold uppercase tracking-wider border rounded-full backdrop-blur-sm ${classes[severity]}`}>
        {severity}
      </span>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold tracking-tight text-corporate-slate">Tickets Radicados ({tickets.length})</h2>
      </div>

      {tickets.length === 0 ? (
        <div className="text-center py-8 text-slate-400 text-sm">
          No hay tickets registrados en esta sesión.
        </div>
      ) : (
        <div className="space-y-3 overflow-y-auto max-h-[350px] pr-1">
          {tickets.map((t) => {
            const isSelected = t.id === selectedTicketId;
            return (
              <div
                key={t.id}
                onClick={() => onSelectTicket(t.id)}
                className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col gap-3 ${
                  isSelected 
                    ? 'bg-white/80 border-neon-cyan shadow-neon-glow' 
                    : 'bg-white/40 border-slate-100 hover:border-slate-300 hover:bg-white/60'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-semibold text-slate-800 leading-tight">{t.title}</h3>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span>Ref: #{t.id}</span>
                      <span>•</span>
                      <span>De: {t.creatorName}</span>
                    </div>
                  </div>
                  {getSeverityBadge(t.severity)}
                </div>

                <div className="flex items-center justify-between gap-4 pt-1 border-t border-slate-100/50 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-500">
                    {getStatusIcon(t.status)}
                    <span className="font-semibold uppercase tracking-wider text-[10px]">
                      {t.status.replace('_', ' ')}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    {t.vertical.replace('_', ' ')}
                  </span>
                </div>

                {/* Controles de Gestión para el Técnico */}
                {isSelected && role === 'SUPPORT' && t.status !== 'RESOLVED' && (
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100/50">
                    <GlassButton
                      disabled={t.status === 'IN_PROGRESS'}
                      onClick={(e) => {
                        e.stopPropagation();
                        onUpdateStatus(t.id, 'IN_PROGRESS', 'Ing. Técnico');
                      }}
                      className="text-[10px] py-1.5 px-2"
                    >
                      Diagnosticar
                    </GlassButton>
                    <GlassButton
                      disabled={t.status === 'TESTING'}
                      onClick={(e) => {
                        e.stopPropagation();
                        onUpdateStatus(t.id, 'TESTING', 'Ing. Técnico');
                      }}
                      className="text-[10px] py-1.5 px-2"
                    >
                      Probar
                    </GlassButton>
                    <GlassButton
                      variant="magenta"
                      onClick={(e) => {
                        e.stopPropagation();
                        onUpdateStatus(t.id, 'RESOLVED', 'Ing. Técnico');
                      }}
                      className="text-[10px] py-1.5 px-2"
                    >
                      Resolver
                    </GlassButton>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
