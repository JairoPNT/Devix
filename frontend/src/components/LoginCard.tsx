import React, { useState } from 'react';
import { GlassButton } from './ui/GlassButton';
import { Layers, KeyRound, User, HelpCircle, ShieldAlert } from 'lucide-react';

interface LoginCardProps {
  onLogin: (username: string, role: 'CLIENT' | 'SUPPORT', hasActivePlan: boolean, name: string) => void;
  onSelectOneTimeSupport: () => void;
}

export const LoginCard: React.FC<LoginCardProps> = ({ onLogin, onSelectOneTimeSupport }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validar caso de uso C (Soporte Admin)
    if (username === 'jairoPnt' && password === 'admin123') {
      onLogin('jairoPnt', 'SUPPORT', false, 'Jairo PNT (Admin)');
      return;
    }

    // Validar caso de uso A (Cliente con Membresía)
    if (username === 'cliente' && password === 'cliente123') {
      onLogin('cliente', 'CLIENT', true, 'Jairo PNT (Enterprise)');
      return;
    }

    setError('Credenciales inválidas para esta demo de usabilidad.');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 flex-col antialiased">
      <div className="glass-container max-w-md w-full p-8 space-y-6 relative border-2 border-[#00F0FF]/30 shadow-[0_0_30px_rgba(0,240,255,0.15)]">
        
        {/* Logo */}
        <div className="text-center space-y-2">
          <div className="bg-[#0F172A] p-3 rounded-2xl text-white inline-block shadow-md border border-white/10">
            <Layers className="w-8 h-8 text-[#00F0FF]" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A]">DEVIX</h1>
          <p className="text-xs font-bold text-slate-500 tracking-widest uppercase">SaaS Ticket Management</p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
              <User className="w-3.5 h-3.5" /> Usuario / Email
            </label>
            <input 
              type="text" 
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ej. jairoPnt o cliente@devix.com"
              className="w-full px-4 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
              <KeyRound className="w-3.5 h-3.5" /> Contraseña
            </label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 p-3 rounded-xl text-xs">
              <ShieldAlert className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <GlassButton type="submit" className="w-full mt-2">
            Ingresar al Panel
          </GlassButton>
        </form>

        <div className="border-t border-slate-200/50 pt-4 flex flex-col gap-3">
          {/* Botón One-Time */}
          <GlassButton 
            onClick={onSelectOneTimeSupport} 
            variant="magenta"
            className="w-full text-xs py-2.5 bg-white/30"
          >
            Solicitar Soporte de Pago Único
          </GlassButton>
        </div>

        {/* Guía de Credenciales para la Demo */}
        <div className="bg-slate-100/50 border border-slate-200/60 p-4 rounded-xl text-[11px] text-slate-500 space-y-2">
          <div className="flex items-center gap-1 font-bold text-slate-700">
            <HelpCircle className="w-3.5 h-3.5 text-neon-cyan" />
            <span>Guía de Credenciales (Demo):</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="font-semibold block text-slate-600">Soporte (Admin)</span>
              <span>User: <code className="bg-white px-1 py-0.5 rounded border">jairoPnt</code></span>
              <span className="block">Pass: <code className="bg-white px-1 py-0.5 rounded border">admin123</code></span>
            </div>
            <div>
              <span className="font-semibold block text-slate-600">Cliente (Membresía)</span>
              <span>User: <code className="bg-white px-1 py-0.5 rounded border text-[9px]">cliente</code></span>
              <span className="block">Pass: <code className="bg-white px-1 py-0.5 rounded border">cliente123</code></span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
