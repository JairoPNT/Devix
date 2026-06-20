import { useState } from 'react';
import { useTickets } from './hooks/useTickets';
import { BentoCard } from './components/ui/BentoCard';
import { GlassButton } from './components/ui/GlassButton';
import { TicketForm } from './modules/tickets/TicketForm';
import { TicketSelector } from './modules/tickets/TicketSelector';
import { AuditTimeline } from './modules/audit/AuditTimeline';
import { ShieldCheck, Wifi, WifiOff, RefreshCw, Layers, CheckSquare, Users } from 'lucide-react';

function App() {
  const { tickets, auditLogs, loading, isOffline, createTicket, updateTicketStatus, refresh } = useTickets();
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [role, setRole] = useState<'CLIENT' | 'SUPPORT'>('CLIENT');

  const selectedTicket = tickets.find(t => t.id === selectedTicketId);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased">
      {/* Header Fijo */}
      <header className="glass-container sticky top-0 z-50 px-6 py-4 flex items-center justify-between border-b border-white/50 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="bg-corporate-slate p-2 rounded-xl text-white">
            <Layers className="w-6 h-6 text-neon-cyan animate-pulse" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-corporate-slate">DEVIX</h1>
            <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">SaaS Ticket Management</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Indicador de Red */}
          <div className={`flex items-center gap-1.5 px-3 py-1.5 border rounded-xl text-xs font-semibold ${
            isOffline 
              ? 'bg-amber-50 text-amber-600 border-amber-200' 
              : 'bg-emerald-50 text-emerald-600 border-emerald-200'
          }`}>
            {isOffline ? (
              <>
                <WifiOff className="w-3.5 h-3.5" />
                <span>Modo Demo (Local)</span>
              </>
            ) : (
              <>
                <Wifi className="w-3.5 h-3.5" />
                <span>API Online</span>
              </>
            )}
          </div>

          {/* Selector de Rol */}
          <div className="flex bg-slate-200/50 p-1.5 rounded-2xl border border-slate-200/20">
            <button
              onClick={() => { setRole('CLIENT'); setSelectedTicketId(null); }}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                role === 'CLIENT' 
                  ? 'bg-white text-corporate-slate shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Cliente
            </button>
            <button
              onClick={() => { setRole('SUPPORT'); setSelectedTicketId(null); }}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                role === 'SUPPORT' 
                  ? 'bg-white text-corporate-slate shadow-sm' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Soporte TI
            </button>
          </div>
        </div>
      </header>

      {/* Grid Principal Bento */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Columna Izquierda: Ingreso o Vista de Control */}
        <div className="space-y-6 lg:col-span-1">
          {role === 'CLIENT' ? (
            <BentoCard glowColor="cyan" className="h-full">
              <TicketForm onCreate={createTicket} />
            </BentoCard>
          ) : (
            <BentoCard className="h-full space-y-6">
              <div className="flex items-center gap-2">
                <Users className="text-neon-cyan w-5 h-5" />
                <h2 className="text-xl font-bold tracking-tight text-corporate-slate">Consola del Agente</h2>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                Asignación inteligente y transiciones de estado ágiles. Cada cambio gatilla Server-Sent Events (SSE) y escribe en la bitácora inmutable en tiempo real.
              </p>
              
              <div className="border-t border-slate-100 pt-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-medium text-slate-400">
                  <span>Operador Activo</span>
                  <span className="font-bold text-slate-700">Ing. Técnico (Devix)</span>
                </div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-400">
                  <span>Licencia de Instancia</span>
                  <span className="text-[10px] bg-slate-100 border px-1.5 py-0.5 rounded font-bold uppercase tracking-wider text-slate-500">Single-Tenant</span>
                </div>
              </div>

              <GlassButton onClick={refresh} className="w-full flex items-center justify-center gap-2 text-xs py-2">
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                Sincronizar Datos
              </GlassButton>
            </BentoCard>
          )}
        </div>

        {/* Columna Central: Lista y Selector de Tickets */}
        <div className="lg:col-span-1">
          <BentoCard glowColor="cyan" className="h-full">
            <TicketSelector 
              tickets={tickets} 
              selectedTicketId={selectedTicketId}
              onSelectTicket={setSelectedTicketId}
              role={role}
              onUpdateStatus={updateTicketStatus}
            />
          </BentoCard>
        </div>

        {/* Columna Derecha: Auditoría e Información */}
        <div className="space-y-6 lg:col-span-1">
          <BentoCard glowColor={selectedTicket?.severity === 'URGENT' ? 'magenta' : 'cyan'} className="h-full flex flex-col justify-between min-h-[350px]">
            <AuditTimeline logs={auditLogs} ticketId={selectedTicketId} />
            
            {selectedTicket && (
              <div className="mt-6 border-t border-slate-100/50 pt-4 space-y-2">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span className="font-semibold text-emerald-600">Registro Persistente Inmutable</span>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Este ticket posee una clave criptográfica interna y no admite reescrituras de historial. Cero información oculta.
                </p>
              </div>
            )}
          </BentoCard>
        </div>

      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-200/50 text-center text-xs text-slate-400">
        <p>Devix SaaS • Prototipo de Validación Inicial • Todos los derechos reservados 2026</p>
      </footer>
    </div>
  );
}

export default App;
