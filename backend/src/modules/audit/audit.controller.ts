import { Controller, Get, Query } from '@nestjs/common';
import { AuditService } from './audit.service';

@Controller('audit-logs')
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  @Get()
  findAll(@Query('ticketId') ticketId?: string) {
    if (ticketId) {
      return this.auditService.findByTicketId(ticketId);
    }
    return this.auditService.findAll();
  }
}
