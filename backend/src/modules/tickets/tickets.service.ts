import { Injectable, NotFoundException } from '@nestjs/common';
import { Subject } from 'rxjs';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class TicketsService {
  constructor(private prisma: PrismaService) {}

  public readonly tickets$ = new Subject<any>();

  async findAll() {
    return this.prisma.ticket.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const ticket = await this.prisma.ticket.findUnique({
      where: { id },
      include: { auditLogs: true },
    });
    if (!ticket) {
      throw new NotFoundException(`Ticket con ID ${id} no encontrado`);
    }
    return ticket;
  }

  async create(data: {
    title: string;
    description: string;
    vertical: string;
    severity: string;
    creatorName: string;
  }) {
    const ticket = await this.prisma.$transaction(async (tx) => {
      const newTicket = await tx.ticket.create({
        data: {
          title: data.title,
          description: data.description,
          vertical: data.vertical,
          severity: data.severity,
          creatorName: data.creatorName,
        },
      });

      await tx.auditLog.create({
        data: {
          ticketId: newTicket.id,
          event: 'TICKET_CREATED',
          description: `Ticket creado bajo la vertical ${newTicket.vertical} por ${newTicket.creatorName}`,
          operatorName: newTicket.creatorName,
        },
      });

      return newTicket;
    });

    this.tickets$.next({ type: 'TICKET_CREATED', data: ticket });
    return ticket;
  }

  async updateStatus(
    id: string,
    data: { status: string; assignedTo?: string },
  ) {
    const ticketExist = await this.findOne(id);

    const ticket = await this.prisma.$transaction(async (tx) => {
      const updatedTicket = await tx.ticket.update({
        where: { id },
        data: {
          status: data.status,
          assignedTo: data.assignedTo ?? ticketExist.assignedTo,
        },
      });

      await tx.auditLog.create({
        data: {
          ticketId: id,
          event: 'STATUS_CHANGED',
          description: `Estado actualizado a ${data.status} por ${data.assignedTo ?? 'Sistema'}`,
          operatorName: data.assignedTo ?? 'Sistema',
        },
      });

      return updatedTicket;
    });

    this.tickets$.next({ type: 'STATUS_CHANGED', data: ticket });
    return ticket;
  }
}
