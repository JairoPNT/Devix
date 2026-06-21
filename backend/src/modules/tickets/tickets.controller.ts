import { Controller, Get, Post, Patch, Param, Body, Sse, MessageEvent } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Get()
  findAll() {
    return this.ticketsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ticketsService.findOne(id);
  }

  @Post()
  create(@Body() body: {
    title: string;
    description: string;
    vertical: string;
    severity: string;
    creatorName: string;
  }) {
    return this.ticketsService.create(body);
  }

  @Patch(':id')
  updateStatus(
    @Param('id') id: string,
    @Body() body: { status: string; assignedTo?: string }
  ) {
    return this.ticketsService.updateStatus(id, body);
  }

  @Sse('sse')
  sse(): Observable<MessageEvent> {
    return this.ticketsService.tickets$.pipe(
      map((event) => ({ data: event } as MessageEvent))
    );
  }
}
