import React, { useState } from 'react';
import { GlassButton } from '../../components/ui/GlassButton';
import { CreditCard, Lock, ArrowLeft, RefreshCw } from 'lucide-react';

interface CheckoutFormProps {
  ticketData: {
    title: string;
    description: string;
    vertical: 'SOFTWARE' | 'MARKETING' | 'TI_SUPPORT';
    severity: 'URGENT' | 'MEDIUM' | 'LOW';
    creatorName: string;
  };
  onPaymentSuccess: () => Promise<void>;
  onCancel: () => void;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({
  ticketData,
  onPaymentSuccess,
  onCancel
}) => {
  const [cardNumber, setCardNumber] = useState('4000 1234 5678 9010');
  const [expiry, setExpiry] = useState('12/28');
  const [cvc, setCvc] = useState('123');
  const [processing, setProcessing] = useState(false);

  // Calcular precio
  const getPrice = () => {
    switch (ticketData.severity) {
      case 'URGENT': return 99;
      case 'MEDIUM': return 49;
      case 'LOW': return 29;
    }
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    
    // Simular latencia de red bancaria
    setTimeout(async () => {
      try {
        await onPaymentSuccess();
      } catch (err) {
        alert('Fallo en la transacción de prueba.');
      } finally {
        setProcessing(false);
      }
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="glass-container max-w-xl w-full p-8 grid grid-cols-1 md:grid-cols-2 gap-6 relative border border-white/60">
        
        {/* Resumen de Compra */}
        <div className="space-y-4 border-b md:border-b-0 md:border-r border-slate-200/50 pb-6 md:pb-0 md:pr-6 flex flex-col justify-between">
          <div className="space-y-4">
            <button 
              onClick={onCancel}
              className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-700 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Volver
            </button>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-corporate-slate">Resumen de Compra</h2>
              <p className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Soporte de Pago Único</p>
            </div>
            <div className="bg-slate-100/50 p-4 rounded-xl space-y-2 border">
              <h3 className="font-semibold text-sm text-slate-700">{ticketData.title}</h3>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Vertical:</span>
                <span className="font-bold text-slate-600 uppercase text-[10px]">{ticketData.vertical}</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Criticidad:</span>
                <span className="font-bold text-slate-600 uppercase text-[10px]">{ticketData.severity}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 space-y-1">
            <span className="block text-xs text-slate-400 uppercase font-semibold">Total a Pagar</span>
            <span className="text-4xl font-extrabold text-corporate-slate">${getPrice()} USD</span>
          </div>
        </div>

        {/* Pasarela de Pago */}
        <form onSubmit={handlePay} className="space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <CreditCard className="text-neon-cyan w-5 h-5" />
              <h3 className="text-lg font-bold text-corporate-slate">Pago Seguro</h3>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Nombre en Tarjeta</label>
              <input 
                type="text" 
                required
                value={ticketData.creatorName}
                disabled
                className="w-full px-4 py-2.5 bg-slate-100/70 border border-slate-200 rounded-xl text-slate-500 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Número de Tarjeta</label>
              <input 
                type="text" 
                required
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                className="w-full px-4 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:outline-none focus:border-neon-cyan transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Vencimiento</label>
                <input 
                  type="text" 
                  required
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:outline-none focus:border-neon-cyan transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">CVC</label>
                <input 
                  type="password" 
                  required
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white/50 border border-slate-200 rounded-xl focus:outline-none focus:border-neon-cyan transition-all"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4">
            <GlassButton 
              type="submit" 
              disabled={processing}
              className="w-full flex items-center justify-center gap-2"
            >
              {processing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Procesando...
                </>
              ) : (
                'Procesar Pago Único'
              )}
            </GlassButton>
            
            <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-semibold">
              <Lock className="w-3.5 h-3.5 text-emerald-500" />
              <span>Transacciones de prueba encriptadas SSL</span>
            </div>
          </div>
        </form>

      </div>
    </div>
  );
};
