import React from 'react';
import { type AuditLog, type Ticket } from '../../hooks/useTickets';
import { Check, ClipboardList, RefreshCw, Clock } from 'lucide-react';

interface AuditTimelineProps {
  logs: AuditLog[];
  ticketId: string | null;
  ticket?: Ticket;
}

export const AuditTimeline: React.FC<AuditTimelineProps> = ({ logs, ticketId, ticket }) => {
  // Filtrar logs si hay un ticket seleccionado
  const filteredLogs = ticketId 
    ? logs.filter(l => l.ticketId === ticketId) 
    : logs;

  const getEventIcon = (event: AuditLog['event']) => {
    switch (event) {
      case 'TICKET_CREATED': 
        return <ClipboardList className="w-4 h-4 text-neon-cyan" />;
      case 'STATUS_CHANGED': 
        return <RefreshCw className="w-4 h-4 text-amber-500 animate-spin" style={{ animationDuration: '6s' }} />;
      case 'COMMENT_ADDED': 
        return <Check className="w-4 h-4 text-emerald-500" />;
    }
  };

  const getEventBadge = (event: AuditLog['event']) => {
    const classes = {
      TICKET_CREATED: 'bg-cyan-50 text-cyan-600 border-cyan-100',
      STATUS_CHANGED: 'bg-amber-50 text-amber-600 border-amber-100',
      COMMENT_ADDED: 'bg-emerald-50 text-emerald-600 border-emerald-100'
    };
    return (
      <span className={`text-[9px] px-2 py-0.5 font-bold border rounded-md uppercase tracking-wider ${classes[event]}`}>
        {event.replace('_', ' ')}
      </span>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-bold tracking-tight text-corporate-slate">
          {ticketId ? `Auditoría del Ticket #${ticketId}` : 'Bitácora Inmutable (General)'}
        </h2>
        <span className="text-[10px] bg-slate-100 text-slate-500 border border-slate-200 px-2 py-1 rounded-md font-bold uppercase tracking-widest">
          Append-Only Log
        </span>
      </div>

      {ticket && (
        <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-xs border-b border-slate-200/80 pb-1.5">
            <span className="font-bold text-slate-700">Detalles de la Solicitud</span>
            <span className="text-[9px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded font-bold uppercase tracking-wide">
              {ticket.vertical}
            </span>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-sm leading-snug">{ticket.title}</h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed whitespace-pre-line">
              {(() => {
                const parts = ticket.description.split('[IMAGEN_ADJUNTA]\n');
                return parts[0]?.trim() || '';
              })()}
            </p>
            {(() => {
              const parts = ticket.description.split('[IMAGEN_ADJUNTA]\n');
              const base64 = parts[1]?.trim();
              if (base64) {
                return (
                  <div className="mt-3 border border-slate-200/60 rounded-xl overflow-hidden bg-slate-950/5 max-w-xs group cursor-zoom-in">
                    <span className="block text-[8px] bg-slate-100 text-slate-400 font-bold px-2 py-0.5 border-b uppercase">Captura Adjunta</span>
                    <img src={base64} alt="Evidencia" className="w-full max-h-40 object-contain hover:scale-110 transition-transform duration-300" />
                  </div>
                );
              }
              return null;
            })()}
          </div>
        </div>
      )}

      {filteredLogs.length === 0 ? (
        <div className="text-center py-10 text-slate-400 text-sm">
          {ticketId 
            ? 'Cargando logs de auditoría...' 
            : 'Selecciona un ticket para ver su trazabilidad inmutable.'}
        </div>
      ) : (
        <div className="relative border-l border-slate-200/80 pl-6 ml-3 space-y-6 max-h-[350px] overflow-y-auto pr-1">
          {filteredLogs.map((log) => (
            <div key={log.id} className="relative group">
              {/* Icono de la línea de tiempo */}
              <div className="absolute -left-[37px] top-1 bg-white border border-slate-200 p-1.5 rounded-full shadow-sm z-10 group-hover:border-neon-cyan transition-all duration-300">
                {getEventIcon(log.event)}
              </div>

              {/* Contenido del Log */}
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  {getEventBadge(log.event)}
                  <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(log.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>
                
                <p className="text-sm font-medium text-slate-700 leading-snug">{log.description}</p>
                
                <div className="text-xs text-slate-400 flex items-center gap-1">
                  <span>Operador:</span>
                  <span className="font-semibold text-slate-500">{log.operatorName}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
