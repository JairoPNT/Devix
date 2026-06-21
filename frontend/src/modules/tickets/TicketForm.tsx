import React, { useState } from 'react';
import { GlassButton } from '../../components/ui/GlassButton';
import { PlusCircle, ArrowLeft, ShieldAlert, BadgeAlert, AlertTriangle, Edit3, Mail, BarChart2, Settings, Landmark, Database, HardDrive, Share2, ShieldQuestion, Clock, Camera } from 'lucide-react';

interface TicketFormProps {
  onCreate: (
    title: string,
    description: string,
    vertical: 'SOFTWARE' | 'MARKETING' | 'TI_SUPPORT',
    severity: 'URGENT' | 'MEDIUM' | 'LOW',
    creatorName: string
  ) => Promise<any>;
  defaultCreatorName?: string;
}

// Estructura de opciones rápidas preestablecidas
interface QuickOption {
  id: string;
  title: string;
  vertical: 'SOFTWARE' | 'MARKETING' | 'TI_SUPPORT';
  severity: 'URGENT' | 'MEDIUM' | 'LOW';
  descriptionTemplate: string;
  icon: React.ReactNode;
}

export const TicketForm: React.FC<TicketFormProps> = ({ onCreate, defaultCreatorName }) => {
  // Estados del flujo de radicación
  const [step, setStep] = useState<'LOGIN_NAME' | 'CATEGORY_SELECT' | 'OPTION_SELECT' | 'CONFIRMATION'>(
    defaultCreatorName ? 'CATEGORY_SELECT' : 'LOGIN_NAME'
  );
  const [creatorName, setCreatorName] = useState(defaultCreatorName || '');
  const [selectedCategory, setSelectedCategory] = useState<'NIVEL_1' | 'NIVEL_2' | 'NIVEL_3' | 'GARANTIA_30_DIAS' | null>(null);
  const [selectedOption, setSelectedOption] = useState<QuickOption | null>(null);
  
  // Datos del ticket (autocompletados o personalizados)
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [vertical, setVertical] = useState<'SOFTWARE' | 'MARKETING' | 'TI_SUPPORT'>('SOFTWARE');
  const [severity, setSeverity] = useState<'URGENT' | 'MEDIUM' | 'LOW'>('LOW');
  const [uploadedPhoto, setUploadedPhoto] = useState<string | null>(null);
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  // SOPORTE DE GARANTÍA: 30 Días Post-Entrega
  const opcionesGarantia: QuickOption[] = [
    {
      id: 'cambio_garantia',
      title: 'Cambio de Textos o Fotos',
      vertical: 'MARKETING',
      severity: 'LOW',
      descriptionTemplate: 'Solicitud para reemplazar fotos, ajustar textos o modificar descripciones de producto dentro del periodo de garantía de 30 días.',
      icon: <Edit3 className="w-5 h-5 text-indigo-500" />
    },
    {
      id: 'bug_garantia',
      title: 'Bug Funcional o Error de Código',
      vertical: 'SOFTWARE',
      severity: 'MEDIUM',
      descriptionTemplate: 'Un elemento interactivo, formulario, botón o sección del sitio no funciona como se esperaba o arroja error tras el lanzamiento.',
      icon: <AlertTriangle className="w-5 h-5 text-amber-500" />
    },
    {
      id: 'responsive_garantia',
      title: 'Ajuste de Diseño Móvil (Responsive)',
      vertical: 'SOFTWARE',
      severity: 'LOW',
      descriptionTemplate: 'El sitio presenta descuadres de imágenes, textos cortados o solapamiento de menús al abrirse en pantallas móviles o tablets.',
      icon: <Share2 className="w-5 h-5 text-neon-cyan" />
    }
  ];

  // NIVEL 1: Seguridad, Estabilidad y Caídas Críticas
  const opcionesNivel1: QuickOption[] = [
    {
      id: 'web_caido',
      title: 'Sitio Web Caído (Error 500/502)',
      vertical: 'SOFTWARE',
      severity: 'URGENT',
      descriptionTemplate: 'El sitio web principal no responde, está totalmente fuera de línea o arroja error del servidor de base de datos.',
      icon: <BadgeAlert className="w-5 h-5 text-red-500 animate-pulse" />
    },
    {
      id: 'malware',
      title: 'Desinfección de Malware',
      vertical: 'SOFTWARE',
      severity: 'URGENT',
      descriptionTemplate: 'Aparecen redirecciones maliciosas, avisos de virus de Google o inyección de código spam en la base de datos.',
      icon: <AlertTriangle className="w-5 h-5 text-red-500" />
    },
    {
      id: 'pasarela_fallo',
      title: 'Fallo de Pasarela de Pagos',
      vertical: 'SOFTWARE',
      severity: 'URGENT',
      descriptionTemplate: 'Los clientes no pueden procesar compras en el e-commerce. La pasarela de pagos arroja error crítico en checkout.',
      icon: <Landmark className="w-5 h-5 text-neon-magenta" />
    },
    {
      id: 'ssl_roto',
      title: 'Certificado SSL Roto (HTTPS)',
      vertical: 'TI_SUPPORT',
      severity: 'MEDIUM',
      descriptionTemplate: 'El navegador muestra el error "La conexión no es privada" debido a un certificado SSL vencido o mal configurado.',
      icon: <ShieldAlert className="w-5 h-5 text-amber-500" />
    }
  ];

  // NIVEL 2: Mantenimiento de Contenido y Marketing
  const opcionesNivel2: QuickOption[] = [
    {
      id: 'modificacion_datos',
      title: 'Modificar Textos o Imágenes',
      vertical: 'MARKETING',
      severity: 'LOW',
      descriptionTemplate: 'Solicitud para actualizar textos, cargar nuevos banners de pauta, imágenes de producto o editar la información de contacto.',
      icon: <Edit3 className="w-5 h-5 text-indigo-500" />
    },
    {
      id: 'analitica',
      title: 'Píxeles de Tracking',
      vertical: 'MARKETING',
      severity: 'LOW',
      descriptionTemplate: 'Configuración o actualización de tags de Google Analytics, Meta Pixel de Facebook o códigos de conversión de pauta digital.',
      icon: <BarChart2 className="w-5 h-5 text-emerald-500" />
    },
    {
      id: 'actualizar_plugins',
      title: 'Actualizar Temas o Plugins',
      vertical: 'SOFTWARE',
      severity: 'LOW',
      descriptionTemplate: 'Mantenimiento menor preventivo para actualizar versión de plugins en el gestor de contenido o corregir fallos menores de visualización.',
      icon: <Settings className="w-5 h-5 text-slate-500" />
    },
    {
      id: 'dns_emails',
      title: 'Correos Corporativos y DNS',
      vertical: 'TI_SUPPORT',
      severity: 'MEDIUM',
      descriptionTemplate: 'Solicitud para configurar registros MX de correos corporativos o ajustes menores en la zona DNS del dominio.',
      icon: <Mail className="w-5 h-5 text-amber-500" />
    }
  ];

  // NIVEL 3: Servidores, Migraciones e Infraestructura Avanzada
  const opcionesNivel3: QuickOption[] = [
    {
      id: 'migracion_hosting',
      title: 'Migración Completa de Hosting',
      vertical: 'TI_SUPPORT',
      severity: 'MEDIUM',
      descriptionTemplate: 'Migrar el sitio web completo y las bases de datos de nuestro proveedor de hosting actual hacia un nuevo servidor/VPS.',
      icon: <Share2 className="w-5 h-5 text-neon-cyan animate-pulse" />
    },
    {
      id: 'restauracion_backup',
      title: 'Restaurar sitio desde Backup',
      vertical: 'TI_SUPPORT',
      severity: 'URGENT',
      descriptionTemplate: 'Se requiere restaurar la última copia de seguridad funcional debido a un fallo catastrófico o pérdida de datos recientes.',
      icon: <HardDrive className="w-5 h-5 text-neon-magenta" />
    },
    {
      id: 'db_connection_error',
      title: 'Error de Conexión de Base de Datos',
      vertical: 'SOFTWARE',
      severity: 'URGENT',
      descriptionTemplate: 'Aparece el error "Error establishing a database connection". Requiere optimizar y re-arrancar el motor MySQL/PostgreSQL.',
      icon: <Database className="w-5 h-5 text-red-500" />
    },
    {
      id: 'ajuste_recursos',
      title: 'Límites de Memoria (memory_limit)',
      vertical: 'TI_SUPPORT',
      severity: 'MEDIUM',
      descriptionTemplate: 'Optimizar la configuración del servidor web, aumentando los límites de ejecución de PHP o memoria asignada para evitar caídas por saturación.',
      icon: <Settings className="w-5 h-5 text-indigo-500" />
    }
  ];

  // Sincronizar nombre por defecto si cambia
  React.useEffect(() => {
    if (defaultCreatorName) {
      setCreatorName(defaultCreatorName);
      setStep('CATEGORY_SELECT');
    }
  }, [defaultCreatorName]);

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (creatorName.trim()) setStep('CATEGORY_SELECT');
  };

  const selectCategory = (cat: 'NIVEL_1' | 'NIVEL_2' | 'NIVEL_3' | 'GARANTIA_30_DIAS') => {
    setSelectedCategory(cat);
    setUploadedPhoto(null);
    setStep('OPTION_SELECT');
  };

  const getOptionsByCategory = () => {
    switch (selectedCategory) {
      case 'NIVEL_1': return opcionesNivel1;
      case 'NIVEL_2': return opcionesNivel2;
      case 'NIVEL_3': return opcionesNivel3;
      case 'GARANTIA_30_DIAS': return opcionesGarantia;
      default: return [];
    }
  };

  const selectOption = (opt: QuickOption) => {
    setSelectedOption(opt);
    setTitle(opt.title);
    setDescription(opt.descriptionTemplate);
    setVertical(opt.vertical);
    setSeverity(opt.severity);
    setUploadedPhoto(null);
    setStep('CONFIRMATION');
  };

  const selectCustomOption = () => {
    setSelectedOption(null);
    setTitle('');
    setDescription('');
    setVertical('SOFTWARE');
    setSeverity('LOW');
    setUploadedPhoto(null);
    setStep('CONFIRMATION');
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    setIsSubmitting(true);
    try {
      const finalDescription = uploadedPhoto
        ? `${description}\n\n[IMAGEN_ADJUNTA]\n${uploadedPhoto}`
        : description;

      await onCreate(title, finalDescription, vertical, severity, creatorName);
      setTitle('');
      setDescription('');
      setSelectedOption(null);
      setSelectedCategory(null);
      setUploadedPhoto(null);
      setStep('CATEGORY_SELECT');
    } catch (err) {
      alert('Error al radicar ticket.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-4">
      {/* HEADER DE FORMULARIO DINÁMICO */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <PlusCircle className="text-neon-cyan w-5 h-5" />
          <h2 className="text-xl font-bold tracking-tight text-corporate-slate">Radicar Incidencia</h2>
        </div>
        {step !== 'LOGIN_NAME' && step !== 'CATEGORY_SELECT' && (
          <button 
            onClick={() => {
              if (step === 'CONFIRMATION') setStep('OPTION_SELECT');
              else if (step === 'OPTION_SELECT') setStep('CATEGORY_SELECT');
            }}
            className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-700 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Atrás
          </button>
        )}
      </div>

      {/* PASO 1: Identificación del Cliente */}
      {step === 'LOGIN_NAME' && (
        <form onSubmit={handleNameSubmit} className="space-y-4">
          <p className="text-xs text-slate-500 leading-relaxed">
            Por favor ingresa tu nombre de cliente o empresa para iniciar la radicación de tu soporte técnico.
          </p>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Nombre / Razón Social</label>
            <input 
              type="text" 
              required
              value={creatorName}
              onChange={(e) => setCreatorName(e.target.value)}
              placeholder="Ej. Jairo PNT o Empresa Aliada"
              className="w-full px-4 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:outline-none focus:border-neon-cyan transition-all"
            />
          </div>
          <GlassButton type="submit" className="w-full">
            Continuar
          </GlassButton>
        </form>
      )}

      {/* PASO 2: Selección de Categoría por Niveles */}
      {step === 'CATEGORY_SELECT' && (
        <div className="space-y-4">
          <p className="text-xs text-slate-500 leading-relaxed">
            Hola <span className="font-bold text-slate-700">{creatorName}</span>, selecciona la categoría de tu solicitud:
          </p>
          <div className="grid grid-cols-1 gap-3">
            <button
              onClick={() => selectCategory('NIVEL_1')}
              className="glass-container p-4 text-left border border-slate-200/60 rounded-2xl hover:border-neon-magenta/50 hover:shadow-neon-glow-magenta transition-all duration-300 flex items-center gap-4 group"
            >
              <div className="bg-red-50 p-2.5 rounded-xl text-red-500 group-hover:scale-105 transition-transform">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-xs">NIVEL 1: Seguridad y Caídas Críticas</h3>
                <p className="text-[10px] text-slate-500 mt-0.5">Sitio caído, malware, caídas de pasarela de pagos.</p>
              </div>
            </button>

            <button
              onClick={() => selectCategory('NIVEL_2')}
              className="glass-container p-4 text-left border border-slate-200/60 rounded-2xl hover:border-neon-cyan/50 hover:shadow-neon-glow transition-all duration-300 flex items-center gap-4 group"
            >
              <div className="bg-indigo-50 p-2.5 rounded-xl text-indigo-500 group-hover:scale-105 transition-transform">
                <Edit3 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-xs">NIVEL 2: Contenido, Cambios y Marketing</h3>
                <p className="text-[10px] text-slate-500 mt-0.5">Cargar contenido, DNS, analítica web y plugins.</p>
              </div>
            </button>

            <button
              onClick={() => selectCategory('NIVEL_3')}
              className="glass-container p-4 text-left border border-slate-200/60 rounded-2xl hover:border-neon-cyan/50 hover:shadow-neon-glow transition-all duration-300 flex items-center gap-4 group"
            >
              <div className="bg-cyan-50 p-2.5 rounded-xl text-neon-cyan group-hover:scale-105 transition-transform">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-xs">NIVEL 3: Servidores, Backups y Migración</h3>
                <p className="text-[10px] text-slate-500 mt-0.5">Migrar hosting, restaurar backups, límites de servidor y base de datos.</p>
              </div>
            </button>

            <button
              onClick={() => selectCategory('GARANTIA_30_DIAS')}
              className="glass-container p-4 text-left border border-slate-200/60 rounded-2xl hover:border-neon-cyan/50 hover:shadow-neon-glow transition-all duration-300 flex items-center gap-4 group"
            >
              <div className="bg-emerald-50 p-2.5 rounded-xl text-emerald-500 group-hover:scale-105 transition-transform">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-xs">Garantía de Entrega (30 días)</h3>
                <p className="text-[10px] text-slate-500 mt-0.5">Soporte post-entrega para webs nuevas: textos, fotos o bugs de lanzamiento.</p>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* PASO 3: Selección de Tarjeta Bento de Opción Rápida */}
      {step === 'OPTION_SELECT' && (
        <div className="space-y-4">
          <p className="text-xs text-slate-500 leading-relaxed font-semibold uppercase tracking-wider text-slate-400">
            {selectedCategory === 'NIVEL_1' 
              ? 'Opción Nivel 1' 
              : selectedCategory === 'NIVEL_2' 
                ? 'Opción Nivel 2' 
                : selectedCategory === 'NIVEL_3' 
                  ? 'Opción Nivel 3' 
                  : 'Garantía de Entrega (30 días)'}
          </p>
          
          <div className="grid grid-cols-2 gap-4">
            {getOptionsByCategory().map((opt) => (
              <button
                key={opt.id}
                onClick={() => selectOption(opt)}
                className="glass-container p-4 text-left border border-slate-100/50 rounded-xl hover:border-neon-cyan/50 hover:shadow-sm transition-all flex flex-col justify-between gap-3 group"
              >
                <div className="flex items-center justify-between w-full">
                  <div className="bg-white/70 p-2 rounded-lg group-hover:scale-105 transition-all">
                    {opt.icon}
                  </div>
                  <span className={`text-[8px] px-2 py-0.5 font-bold rounded-full uppercase border backdrop-blur-sm tracking-wide ${
                    opt.severity === 'URGENT' 
                      ? 'bg-[#FF007A]/10 text-[#FF007A] border-[#FF007A]/35 shadow-[0_0_8px_rgba(255,0,122,0.15)]' 
                      : opt.severity === 'MEDIUM' 
                        ? 'bg-amber-500/10 text-amber-500 border-amber-500/35 shadow-[0_0_8px_rgba(245,158,11,0.15)]' 
                        : 'bg-[#00F0FF]/10 text-[#007A87] border-[#00F0FF]/35'
                  }`}>
                    {opt.severity}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-xs leading-tight">{opt.title}</h4>
                </div>
              </button>
            ))}

            {/* Opción Personalizada */}
            <button
              onClick={selectCustomOption}
              className="glass-container p-4 text-left border border-slate-100/50 rounded-xl hover:border-neon-magenta/50 hover:shadow-sm transition-all flex flex-col justify-between gap-3 group bg-white/20"
            >
              <div className="bg-slate-50 p-2 rounded-lg inline-block">
                <ShieldQuestion className="w-5 h-5 text-slate-500" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-xs leading-tight">Otro caso</h4>
                <p className="text-[9px] text-slate-400 mt-0.5">Escribir requerimiento a medida.</p>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* PASO 4: Confirmación y Ajustes Finales */}
      {step === 'CONFIRMATION' && (
        <form onSubmit={handleFinalSubmit} className="space-y-4">
          <div className="bg-slate-100/50 border border-slate-200/50 p-4 rounded-2xl space-y-2">
            <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest">Especificaciones de Ticket</span>
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">{title || 'Caso Personalizado'}</span>
              <span className={`text-[9px] px-2.5 py-0.5 font-bold uppercase rounded-full border backdrop-blur-sm tracking-wide ${
                severity === 'URGENT' 
                  ? 'bg-[#FF007A]/10 text-[#FF007A] border-[#FF007A]/35 shadow-[0_0_8px_rgba(255,0,122,0.15)]' 
                  : severity === 'MEDIUM' 
                    ? 'bg-amber-500/10 text-amber-500 border-amber-500/35 shadow-[0_0_8px_rgba(245,158,11,0.15)]' 
                    : 'bg-[#00F0FF]/10 text-[#007A87] border-[#00F0FF]/35'
              }`}>
                {severity}
              </span>
            </div>
            {selectedOption && (
              <p className="text-[10px] text-slate-400 leading-relaxed italic">
                "{selectedOption.descriptionTemplate}"
              </p>
            )}
          </div>

          {!selectedOption && (
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Título del Soporte</label>
              <input 
                type="text" 
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej. Error al conectar hosting o migrar WordPress"
                className="w-full px-4 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:outline-none focus:border-neon-cyan transition-all"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Información Adicional o Requisitos</label>
            <textarea 
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detalla qué hosting usas, dónde tienes los respaldos o qué error específico aparece. Cero información oculta."
              className="w-full px-4 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:outline-none focus:border-neon-cyan transition-all"
            />
          </div>

          {/* Campo Adjuntar Fotos */}
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Camera className="w-3.5 h-3.5 text-slate-500" /> Adjuntar captura o foto (Opcional)
            </label>
            {!uploadedPhoto ? (
              <div className="relative border border-dashed border-slate-300 rounded-xl p-4 flex flex-col items-center justify-center bg-white/20 hover:bg-white/40 transition-all cursor-pointer">
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <Camera className="w-6 h-6 text-slate-400 mb-1" />
                <span className="text-[10px] text-slate-500 font-medium">Click o arrastra para cargar imagen</span>
              </div>
            ) : (
              <div className="relative rounded-xl border border-slate-200 p-2 bg-white/80 flex items-center gap-3">
                <img src={uploadedPhoto} className="w-12 h-12 object-cover rounded-lg border border-slate-100" alt="Preview" />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] text-emerald-600 font-bold block truncate">¡Foto cargada con éxito!</span>
                  <span className="text-[8px] text-slate-400 block truncate">Se adjuntará al ticket de forma segura</span>
                </div>
                <button 
                  type="button"
                  onClick={() => setUploadedPhoto(null)}
                  className="text-xs text-red-500 hover:text-red-700 font-bold px-2 py-1 rounded transition-colors"
                >
                  Eliminar
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Capa / Vertical</label>
              <select 
                value={vertical}
                onChange={(e) => setVertical(e.target.value as any)}
                className="w-full px-3 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:outline-none focus:border-neon-cyan transition-all"
              >
                <option value="SOFTWARE">Desarrollo Software / Web</option>
                <option value="MARKETING">Marketing / Diseño</option>
                <option value="TI_SUPPORT">Soporte TI / Servidores</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Urgencia sugerida</label>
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

          <GlassButton 
            type="submit" 
            disabled={isSubmitting}
            variant={severity === 'URGENT' ? 'magenta' : 'cyan'}
            className="w-full mt-2"
          >
            {isSubmitting ? 'Enviando...' : 'Radicar en Devix'}
          </GlassButton>
        </form>
      )}
    </div>
  );
};
