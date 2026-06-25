import { Controller, Get, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { PropertiesService } from './properties/properties.service';
import { LeadsService } from './leads/leads.service';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly propertiesService: PropertiesService,
    private readonly leadsService: LeadsService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @UseGuards(JwtAuthGuard)
  @Get('admin/dashboard-stats')
  async getDashboardStats() {
    const propertyStats = await this.propertiesService.getStats();
    const leadStats = await this.leadsService.getStats();

    return {
      ...propertyStats,
      ...leadStats,
    };
  }
}
