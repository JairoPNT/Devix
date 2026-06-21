import { useState } from 'react';
import { useTickets } from './hooks/useTickets';
import { BentoCard } from './components/ui/BentoCard';
import { GlassButton } from './components/ui/GlassButton';
import { TicketForm } from './modules/tickets/TicketForm';
import { TicketSelector } from './modules/tickets/TicketSelector';
import { AuditTimeline } from './modules/audit/AuditTimeline';
import { LoginCard } from './components/LoginCard';
import { CheckoutForm } from './modules/tickets/CheckoutForm';
import { 
  ShieldCheck, Wifi, WifiOff, RefreshCw, Layers, LogOut, 
  PlusCircle, History, ClipboardList, LayoutDashboard,
  Clock, CheckCircle2, Building2, UserCheck
} from 'lucide-react';

interface CurrentUser {
  username: string;
  role: 'CLIENT' | 'SUPPORT' | 'ANONYMOUS';
  hasActivePlan: boolean;
  name: string;
  companyName?: string;
  position?: string;
}

function App() {
  const { tickets, auditLogs, loading, isOffline, createTicket, updateTicketStatus, refresh } = useTickets();
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  
  // Estados de navegación y sesión
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [view, setView] = useState<'LOGIN' | 'CHECKOUT' | 'ONE_TIME_FORM'>('LOGIN');
  
  // Navegación dentro del panel principal
  const [panelSection, setPanelSection] = useState<'DASHBOARD' | 'NEW_TICKET' | 'HISTORY' | 'AUDIT'>('DASHBOARD');
  
  // Datos temporales del ticket creados durante el soporte único
  const [tempTicket, setTempTicket] = useState<{
    title: string;
    description: string;
    vertical: 'SOFTWARE' | 'MARKETING' | 'TI_SUPPORT';
    severity: 'URGENT' | 'MEDIUM' | 'LOW';
    creatorName: string;
  } | null>(null);

  const selectedTicket = tickets.find(t => t.id === selectedTicketId);

  // Manejar Login exitoso
  const handleLogin = (username: string, role: 'CLIENT' | 'SUPPORT', hasActivePlan: boolean, name: string) => {
    const company = role === 'SUPPORT' ? 'Devix Corp' : 'PNT Media';
    const position = role === 'SUPPORT' ? 'Administrador de Soporte' : 'Director de Tecnología';
    
    setCurrentUser({ username, role, hasActivePlan, name, companyName: company, position });
    setView('DASHBOARD' as any); // Cambiar vista a flujo principal
    setPanelSection('DASHBOARD');
  };

  // Logout
  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedTicketId(null);
    setView('LOGIN');
  };

  // Callback de creación de ticket en UI
  const handleTicketCreateRequest = async (
    title: string,
    description: string,
    vertical: 'SOFTWARE' | 'MARKETING' | 'TI_SUPPORT',
    severity: 'URGENT' | 'MEDIUM' | 'LOW',
    creatorName: string
  ) => {
    if (currentUser?.hasActivePlan) {
      await createTicket(title, description, vertical, severity, creatorName);
      setPanelSection('HISTORY'); // Ir al historial tras radicar
    } else {
      setTempTicket({ title, description, vertical, severity, creatorName });
      setView('CHECKOUT');
    }
  };

  // Callback de pago exitoso (Soporte Único)
  const handlePaymentSuccess = async () => {
    if (!tempTicket) return;
    try {
      const created = await createTicket(
        tempTicket.title,
        tempTicket.description,
        tempTicket.vertical,
        tempTicket.severity,
        tempTicket.creatorName
      );
      
      setCurrentUser({
        username: 'anonymous',
        role: 'ANONYMOUS',
        hasActivePlan: false,
        name: tempTicket.creatorName,
        companyName: 'Cliente Particular',
        position: 'Soporte Único'
      });
      
      if (created && created.id) {
        setSelectedTicketId(created.id);
      }
      
      setTempTicket(null);
      setView('DASHBOARD' as any);
      setPanelSection('HISTORY');
    } catch (err) {
      console.error(err);
      alert('Error al crear el ticket.');
    }
  };

  // Vistas condicionales de login/checkout fuera del dashboard principal
  if (view === 'LOGIN') {
    return (
      <LoginCard 
        onLogin={handleLogin} 
        onSelectOneTimeSupport={() => setView('ONE_TIME_FORM')} 
      />
    );
  }

  if (view === 'CHECKOUT' && tempTicket) {
    return (
      <CheckoutForm 
        ticketData={tempTicket}
        onPaymentSuccess={handlePaymentSuccess}
        onCancel={() => setView('ONE_TIME_FORM')}
      />
    );
  }

  if (view === 'ONE_TIME_FORM') {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 flex-col antialiased">
        <BentoCard glowColor="magenta" className="max-w-xl w-full p-8 relative border-2 border-[#FF007A]/30 shadow-[0_0_30px_rgba(255,0,122,0.15)]">
          <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-2">
            <span className="text-[10px] bg-[#FF007A]/10 text-[#FF007A] border border-[#FF007A]/20 px-2 py-1 rounded-md font-bold uppercase tracking-widest">
              Soporte Único
            </span>
            <button 
              onClick={() => setView('LOGIN')}
              className="text-xs text-slate-400 hover:text-slate-700 transition-colors"
            >
              Cancelar
            </button>
          </div>
          <TicketForm onCreate={handleTicketCreateRequest} />
        </BentoCard>
      </div>
    );
  }

  // Filtrar tickets si es un usuario de soporte único
  const visibleTickets = currentUser?.role === 'ANONYMOUS'
    ? tickets.filter(t => t.creatorName === currentUser.name)
    : tickets;

  // Estadísticas del Panel
  const countTickets = (status: string) => visibleTickets.filter(t => t.status === status).length;
  const totalOpen = countTickets('OPEN') + countTickets('IN_PROGRESS') + countTickets('TESTING');
  const totalResolved = countTickets('RESOLVED');

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8 antialiased">
      
      {/* 0. CONTENEDOR FLOTANTE CENTRAL DE MARCA */}
      <div className="main-shell w-full max-w-7xl min-h-[85vh] flex flex-col md:flex-row overflow-hidden">
        
        {/* 1. PANEL LATERAL IZQUIERDO (SIDEBAR) */}
        <aside className="w-full md:w-64 bg-[#0F172A]/85 backdrop-blur-xl text-slate-300 flex flex-col justify-between p-6 border-r border-white/10 flex-shrink-0 z-40">
          <div className="space-y-8">
            
            {/* Logo de Devix */}
            <div className="flex items-center gap-3">
              <div className="bg-neon-cyan/10 p-2.5 rounded-xl text-neon-cyan border border-neon-cyan/20">
                <Layers className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h2 className="text-xl font-black text-white tracking-tight">DEVIX</h2>
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block">SaaS Panel</span>
              </div>
            </div>

            {/* Información del Cliente Contratante */}
            <div className="bg-slate-800/40 border border-slate-800/60 p-4 rounded-2xl space-y-3">
              <div className="flex items-center gap-2 text-neon-cyan">
                <Building2 className="w-4 h-4" />
                <span className="text-xs font-bold text-white tracking-wide truncate">
                  {currentUser?.companyName}
                </span>
              </div>
              <div className="border-t border-slate-800 pt-2 space-y-1">
                <span className="text-xs font-semibold text-slate-200 block truncate">{currentUser?.name}</span>
                <span className="text-[10px] text-slate-500 font-medium block truncate flex items-center gap-1">
                  <UserCheck className="w-3 h-3 text-slate-500" /> {currentUser?.position}
                </span>
              </div>
            </div>

            {/* Menú de Navegación del Panel */}
            <nav className="space-y-1">
              <button
                onClick={() => setPanelSection('DASHBOARD')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                  panelSection === 'DASHBOARD'
                    ? 'bg-[#00F0FF] text-slate-900 shadow-neon-glow'
                    : 'hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Mi Plan & Resumen</span>
              </button>

              {currentUser?.role !== 'SUPPORT' && (
                <button
                  onClick={() => setPanelSection('NEW_TICKET')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                    panelSection === 'NEW_TICKET'
                      ? 'bg-[#00F0FF] text-slate-900 shadow-neon-glow'
                      : 'hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Solicitar Ticket</span>
                </button>
              )}

              <button
                onClick={() => setPanelSection('HISTORY')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                  panelSection === 'HISTORY'
                    ? 'bg-[#00F0FF] text-slate-900 shadow-neon-glow'
                    : 'hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <History className="w-4 h-4" />
                <span>Historial de Tickets</span>
              </button>

              <button
                onClick={() => setPanelSection('AUDIT')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                  panelSection === 'AUDIT'
                    ? 'bg-[#00F0FF] text-slate-900 shadow-neon-glow'
                    : 'hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <ClipboardList className="w-4 h-4" />
                <span>Bitácora de Auditoría</span>
              </button>
            </nav>
          </div>

          {/* Botón de Logout */}
          <div className="pt-6 border-t border-slate-800">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-red-950/40 hover:text-red-400 hover:border-red-900/30 border border-slate-700/50 rounded-xl text-xs font-bold transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span>Cerrar Sesión</span>
            </button>
          </div>
        </aside>

        {/* 2. ÁREA DE CONTENIDO PRINCIPAL (DERECHA) */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#0F172A]/40 backdrop-blur-md">
          
          {/* Barra Superior */}
          <header className="bg-white/5 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between z-30">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
              <span>Sección</span>
              <span>/</span>
              <span className="text-white tracking-wide">{panelSection.replace('_', ' ')}</span>
            </div>

            <div className="flex items-center gap-4">
              {/* Indicador de Red */}
              <div className={`flex items-center gap-1.5 px-3 py-1.5 border rounded-xl text-xs font-semibold ${
                isOffline 
                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' 
                  : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
              }`}>
                {isOffline ? (
                  <>
                    <WifiOff className="w-3.5 h-3.5" />
                    <span>Modo Demo</span>
                  </>
                ) : (
                  <>
                    <Wifi className="w-3.5 h-3.5" />
                    <span>API Online</span>
                  </>
                )}
              </div>
              <GlassButton onClick={refresh} className="text-xs py-1.5 px-3 flex items-center gap-1 bg-white/5 border-white/10 text-white hover:bg-white/10">
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                Sincronizar
              </GlassButton>
            </div>
          </header>

        {/* Contenido Dinámico de la Sección */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-6xl w-full mx-auto space-y-6">
          
          {/* VISTA 1: DASHBOARD INICIAL (PLAN & RESUMEN) */}
          {panelSection === 'DASHBOARD' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Tarjeta de Información de Plan */}
              <BentoCard glowColor="cyan" className="md:col-span-2 space-y-6">
                <div>
                  <span className="text-[10px] bg-emerald-50 text-emerald-600 border border-emerald-100 px-2.5 py-1 rounded-md font-bold uppercase tracking-widest">
                    {currentUser?.hasActivePlan ? 'Membresía Activa' : 'Sin Suscripción'}
                  </span>
                  <h3 className="text-2xl font-black text-slate-800 mt-3 tracking-tight">
                    {currentUser?.hasActivePlan ? 'Plan Enterprise Contratado' : 'Soporte Único / Anónimo'}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {currentUser?.hasActivePlan 
                      ? 'Tu empresa PNT Media cuenta con cobertura técnica total de Devix en tus verticales activas. Tus SLA están garantizados al 100%.'
                      : 'Has accedido de forma temporal para radicar una solicitud de pago único. Si deseas contratar un plan con soporte mensual ilimitado, contáctanos.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100 pt-6">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Acuerdo SLA</span>
                    <span className="text-sm font-bold text-slate-700 block mt-0.5">
                      {currentUser?.hasActivePlan ? 'Máx. 2 Horas' : 'N/A (Soporte Único)'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Soporte Mensual</span>
                    <span className="text-sm font-bold text-slate-700 block mt-0.5">
                      {currentUser?.hasActivePlan ? 'Ilimitado' : '1 Ticket Único'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Línea Telefónica</span>
                    <span className="text-sm font-bold text-slate-700 block mt-0.5">
                      {currentUser?.hasActivePlan ? 'VIP Activa' : 'No Contratada'}
                    </span>
                  </div>
                </div>
              </BentoCard>

              {/* Tarjetas Bento de Estadísticas Rápidas */}
              <div className="md:col-span-1 grid grid-cols-1 gap-4">
                <BentoCard className="flex items-center gap-4 bg-white/40">
                  <div className="bg-amber-50 p-3 rounded-xl text-amber-500">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Tickets Activos</span>
                    <span className="text-xl font-extrabold text-corporate-slate block leading-tight">{totalOpen}</span>
                  </div>
                </BentoCard>

                <BentoCard className="flex items-center gap-4 bg-white/40">
                  <div className="bg-emerald-50 p-3 rounded-xl text-emerald-500">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Tickets Resueltos</span>
                    <span className="text-xl font-extrabold text-corporate-slate block leading-tight">{totalResolved}</span>
                  </div>
                </BentoCard>

                <BentoCard className="flex items-center gap-4 bg-white/40">
                  <div className="bg-cyan-50 p-3 rounded-xl text-neon-cyan">
                    <RefreshCw className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">SLA Cumplido</span>
                    <span className="text-xl font-extrabold text-corporate-slate block leading-tight">100%</span>
                  </div>
                </BentoCard>
              </div>

            </div>
          )}

          {/* VISTA 2: FORMULARIO DE NUEVO TICKET */}
          {panelSection === 'NEW_TICKET' && (
            <div className="max-w-2xl mx-auto">
              <BentoCard glowColor="cyan" className="p-8">
                <TicketForm onCreate={handleTicketCreateRequest} defaultCreatorName={currentUser?.name} />
              </BentoCard>
            </div>
          )}

          {/* VISTA 3: HISTORIAL DE TICKETS (SELECTOR & DETALLE) */}
          {panelSection === 'HISTORY' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1.5 lg:border-r lg:border-slate-200/60 lg:pr-6 space-y-4">
                <TicketSelector 
                  tickets={visibleTickets}
                  selectedTicketId={selectedTicketId}
                  onSelectTicket={setSelectedTicketId}
                  role={currentUser?.role === 'SUPPORT' ? 'SUPPORT' : 'CLIENT'}
                  onUpdateStatus={updateTicketStatus}
                />
              </div>
              <div className="lg:col-span-1.5">
                <BentoCard glowColor={selectedTicket?.severity === 'URGENT' ? 'magenta' : 'cyan'} className="h-full flex flex-col justify-between min-h-[350px]">
                  <AuditTimeline logs={auditLogs} ticketId={selectedTicketId} ticket={selectedTicket} />
                  
                  {selectedTicket && (
                    <div className="mt-6 border-t border-slate-100/50 pt-4 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <ShieldCheck className="w-4 h-4 text-emerald-500" />
                        <span className="font-semibold text-emerald-600">Registro Persistente Inmutable</span>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                        Este ticket posee una clave criptográfica interna y no admite reescrituras de historial. Cero información oculta.
                      </p>
                    </div>
                  )}
                </BentoCard>
              </div>
            </div>
          )}

          {/* VISTA 4: BITÁCORA DE AUDITORÍA GENERAL */}
          {panelSection === 'AUDIT' && (
            <div className="max-w-3xl mx-auto">
              <BentoCard glowColor="cyan" className="p-8">
                <AuditTimeline logs={auditLogs} ticketId={null} />
              </BentoCard>
            </div>
          )}

        </main>
      </div>
      </div>
    </div>
  );
}

export default App;
