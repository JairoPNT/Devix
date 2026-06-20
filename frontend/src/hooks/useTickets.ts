import { useState, useEffect, useCallback } from 'react';

export interface Ticket {
  id: string;
  title: string;
  description: string;
  vertical: 'SOFTWARE' | 'MARKETING' | 'TI_SUPPORT';
  severity: 'URGENT' | 'MEDIUM' | 'LOW';
  status: 'OPEN' | 'IN_PROGRESS' | 'TESTING' | 'RESOLVED';
  createdAt: string;
  updatedAt: string;
  assignedTo: string | null;
  creatorName: string;
}

export interface AuditLog {
  id: string;
  ticketId: string;
  event: 'TICKET_CREATED' | 'STATUS_CHANGED' | 'COMMENT_ADDED';
  description: string;
  operatorName: string;
  createdAt: string;
}

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000') + '/api';

export const useTickets = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(false);

  // Inicializar modo offline en memoria local
  const getOfflineData = () => {
    const localT = localStorage.getItem('devix_tickets');
    const localL = localStorage.getItem('devix_logs');
    return {
      tickets: localT ? JSON.parse(localT) : [],
      logs: localL ? JSON.parse(localL) : []
    };
  };

  const saveOfflineData = (t: Ticket[], l: AuditLog[]) => {
    localStorage.setItem('devix_tickets', JSON.stringify(t));
    localStorage.setItem('devix_logs', JSON.stringify(l));
  };

  // Carga inicial
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const ticketsRes = await fetch(`${API_URL}/tickets`);
      if (!ticketsRes.ok) throw new Error('Error al cargar tickets');
      const ticketsData = await ticketsRes.json();
      
      const logsRes = await fetch(`${API_URL}/audit-logs`);
      const logsData = await logsRes.json();

      setTickets(ticketsData);
      setAuditLogs(logsData);
      setIsOffline(false);
    } catch (err) {
      console.warn("Backend desconectado. Usando base de datos local (Offline mode).", err);
      const offline = getOfflineData();
      
      // Si el localStorage está vacío, poblar con datos seed para la demostración
      if (offline.tickets.length === 0) {
        const seedTickets: Ticket[] = [
          {
            id: '1',
            title: 'Error de render en pasarela de pagos',
            description: 'El botón de pagar con tarjeta se queda colgado y no responde en producción.',
            vertical: 'SOFTWARE',
            severity: 'URGENT',
            status: 'OPEN',
            createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
            updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
            assignedTo: null,
            creatorName: 'Jairo PNT'
          },
          {
            id: '2',
            title: 'Configurar DNS para nuevo landing page',
            description: 'Redireccionar el subdominio landing.devix.com a las DNS de Vercel.',
            vertical: 'MARKETING',
            severity: 'MEDIUM',
            status: 'IN_PROGRESS',
            createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
            updatedAt: new Date(Date.now() - 3600000 * 3).toISOString(),
            assignedTo: 'Ing. Carlos',
            creatorName: 'Agencia Aliada'
          }
        ];

        const seedLogs: AuditLog[] = [
          {
            id: 'l1',
            ticketId: '1',
            event: 'TICKET_CREATED',
            description: 'Ticket creado por Jairo PNT',
            operatorName: 'Jairo PNT',
            createdAt: new Date(Date.now() - 3600000 * 2).toISOString()
          },
          {
            id: 'l2',
            ticketId: '2',
            event: 'TICKET_CREATED',
            description: 'Ticket creado por Agencia Aliada',
            operatorName: 'Agencia Aliada',
            createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
          },
          {
            id: 'l3',
            ticketId: '2',
            event: 'STATUS_CHANGED',
            description: 'Estado cambiado a En Diagnóstico y asignado a Ing. Carlos',
            operatorName: 'Ing. Carlos',
            createdAt: new Date(Date.now() - 3600000 * 3).toISOString()
          }
        ];

        saveOfflineData(seedTickets, seedLogs);
        setTickets(seedTickets);
        setAuditLogs(seedLogs);
      } else {
        setTickets(offline.tickets);
        setAuditLogs(offline.logs);
      }
      setIsOffline(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Crear Ticket
  const createTicket = async (title: string, description: string, vertical: Ticket['vertical'], severity: Ticket['severity'], creatorName: string) => {
    if (isOffline) {
      const newTicket: Ticket = {
        id: Math.random().toString(36).substring(2, 9),
        title,
        description,
        vertical,
        severity,
        status: 'OPEN',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        assignedTo: null,
        creatorName
      };

      const newLog: AuditLog = {
        id: Math.random().toString(36).substring(2, 9),
        ticketId: newTicket.id,
        event: 'TICKET_CREATED',
        description: `Ticket creado bajo la vertical ${vertical} por ${creatorName}`,
        operatorName: creatorName,
        createdAt: new Date().toISOString()
      };

      const updatedT = [newTicket, ...tickets];
      const updatedL = [newLog, ...auditLogs];
      
      saveOfflineData(updatedT, updatedL);
      setTickets(updatedT);
      setAuditLogs(updatedL);
      return newTicket;
    }

    try {
      const res = await fetch(`${API_URL}/tickets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, vertical, severity, creatorName })
      });
      if (!res.ok) throw new Error('Error al guardar ticket en la API');
      const ticket = await res.json();
      
      // Recargar datos para traer la auditoría generada por el backend
      await fetchData();
      return ticket;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  // Actualizar Estado
  const updateTicketStatus = async (id: string, status: Ticket['status'], operatorName: string) => {
    if (isOffline) {
      const updatedT = tickets.map(t => {
        if (t.id === id) {
          return { ...t, status, updatedAt: new Date().toISOString(), assignedTo: operatorName };
        }
        return t;
      });

      const newLog: AuditLog = {
        id: Math.random().toString(36).substring(2, 9),
        ticketId: id,
        event: 'STATUS_CHANGED',
        description: `Estado actualizado a ${status} por ${operatorName}`,
        operatorName,
        createdAt: new Date().toISOString()
      };

      const updatedL = [newLog, ...auditLogs];

      saveOfflineData(updatedT, updatedL);
      setTickets(updatedT);
      setAuditLogs(updatedL);
      return;
    }

    try {
      const res = await fetch(`${API_URL}/tickets/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, assignedTo: operatorName })
      });
      if (!res.ok) throw new Error('Error al actualizar ticket en backend');
      await fetchData();
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  return {
    tickets,
    auditLogs,
    loading,
    isOffline,
    createTicket,
    updateTicketStatus,
    refresh: fetchData
  };
};
