import { Controller, Post, UseInterceptors, UploadedFiles, UseGuards, Req, BadRequestException } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { Request } from 'express';
import { UploadService } from './upload.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @UseGuards(JwtAuthGuard)
  @Post('media')
  @UseInterceptors(FilesInterceptor('files', 10)) // Support up to 10 files
  async uploadMedia(
    @UploadedFiles() files: Express.Multer.File[],
    @Req() req: any,
  ) {
    if (!files || files.length === 0) {
      throw new BadRequestException('No files uploaded');
    }

    const urls = await Promise.all(
      files.map((file) => this.uploadService.uploadFile(file, req)),
    );

    return { urls };
  }
}
