import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { TicketsModule } from './modules/tickets/tickets.module';
import { AuditModule } from './modules/audit/audit.module';

@Module({
  imports: [PrismaModule, TicketsModule, AuditModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}


