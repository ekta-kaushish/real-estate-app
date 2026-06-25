import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { CreatePropertyDto, UpdatePropertyDto, FilterPropertyDto } from './dto/property.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('properties')
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Get()
  async findAll(@Query() query: FilterPropertyDto) {
    return this.propertiesService.findAll(query);
  }

  @Get('featured')
  async getFeatured() {
    return this.propertiesService.getFeatured();
  }

  @Get('slug/:slug')
  async findOneBySlug(@Param('slug') slug: string) {
    return this.propertiesService.findOneBySlug(slug);
  }

  @Get('similar/:slug')
  async getSimilar(@Param('slug') slug: string) {
    return this.propertiesService.getSimilar(slug);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() createPropertyDto: CreatePropertyDto) {
    return this.propertiesService.create(createPropertyDto);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async update(@Param('id') id: string, @Body() updatePropertyDto: UpdatePropertyDto) {
    return this.propertiesService.update(id, updatePropertyDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.propertiesService.remove(id);
    return { message: 'Property deleted successfully' };
  }
}
