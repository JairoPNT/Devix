import React, { useState } from 'react';
import { GlassButton } from '../../components/ui/GlassButton';
import { PlusCircle, Info } from 'lucide-react';

interface TicketFormProps {
  onCreate: (
    title: string,
    description: string,
    vertical: 'SOFTWARE' | 'MARKETING' | 'TI_SUPPORT',
    severity: 'URGENT' | 'MEDIUM' | 'LOW',
    creatorName: string
  ) => Promise<any>;
}

export const TicketForm: React.FC<TicketFormProps> = ({ onCreate }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [vertical, setVertical] = useState<'SOFTWARE' | 'MARKETING' | 'TI_SUPPORT'>('SOFTWARE');
  const [severity, setSeverity] = useState<'URGENT' | 'MEDIUM' | 'LOW'>('LOW');
  const [creatorName, setCreatorName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !creatorName) return;

    setIsSubmitting(true);
    try {
      await onCreate(title, description, vertical, severity, creatorName);
      setTitle('');
      setDescription('');
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      alert('Ocurrió un error al enviar tu solicitud de soporte.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <PlusCircle className="text-neon-cyan w-5 h-5" />
        <h2 className="text-xl font-bold tracking-tight text-corporate-slate">Radicar Incidencia</h2>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Tu Nombre</label>
        <input 
          type="text" 
          required
          value={creatorName}
          onChange={(e) => setCreatorName(e.target.value)}
          placeholder="Ej. Jairo PNT"
          className="w-full px-4 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Título del Requerimiento</label>
        <input 
          type="text" 
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ej. Fallo en login o ajuste de pauta"
          className="w-full px-4 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Área / Vertical</label>
          <select 
            value={vertical}
            onChange={(e) => setVertical(e.target.value as any)}
            className="w-full px-3 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:outline-none focus:border-neon-cyan transition-all"
          >
            <option value="SOFTWARE">Desarrollo Software</option>
            <option value="MARKETING">Marketing Digital</option>
            <option value="TI_SUPPORT">Soporte e Infraestructura TI</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Criticidad</label>
          <select 
            value={severity}
            onChange={(e) => setSeverity(e.target.value as any)}
            className="w-full px-3 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:outline-none focus:border-neon-cyan transition-all"
          >
            <option value="LOW">Baja (Low)</option>
            <option value="MEDIUM">Media (Medium)</option>
            <option value="URGENT">Urgente (Urgent)</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Descripción Detallada</label>
        <textarea 
          required
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Explica detalladamente la falla o solicitud. Honestidad brutal."
          className="w-full px-4 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
        />
      </div>

      <GlassButton 
        type="submit" 
        disabled={isSubmitting}
        variant={severity === 'URGENT' ? 'magenta' : 'cyan'}
        className="w-full mt-2"
      >
        {isSubmitting ? 'Enviando...' : 'Radicar en Devix'}
      </GlassButton>

      {success && (
        <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-sm transition-all duration-300">
          <Info className="w-4 h-4 flex-shrink-0" />
          <span>¡Incidencia radicada con éxito! La auditoría de tu ticket ha iniciado.</span>
        </div>
      )}
    </form>
  );
};
