import { Injectable, Logger, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary } from 'cloudinary';
import * as fs from 'fs/promises';
import * as path from 'path';
import { Request } from 'express';

@Injectable()
export class UploadService {
  private readonly logger = new Logger(UploadService.name);
  private isCloudinaryConfigured = false;

  constructor(private configService: ConfigService) {
    const cloudName = this.configService.get<string>('CLOUDINARY_CLOUD_NAME');
    const apiKey = this.configService.get<string>('CLOUDINARY_API_KEY');
    const apiSecret = this.configService.get<string>('CLOUDINARY_API_SECRET');

    if (cloudName && apiKey && apiSecret) {
      cloudinary.config({
        cloud_name: cloudName,
        api_key: apiKey,
        api_secret: apiSecret,
      });
      this.isCloudinaryConfigured = true;
      this.logger.log('Cloudinary successfully configured for media uploads.');
    } else {
      this.logger.warn('Cloudinary credentials missing. Defaulting to local public file storage.');
    }
  }

  async uploadFile(file: Express.Multer.File, req: Request): Promise<string> {
    if (!file) {
      throw new BadRequestException('No file provided');
    }

    if (this.isCloudinaryConfigured) {
      return this.uploadToCloudinary(file);
    } else {
      return this.saveLocally(file, req);
    }
  }

  private async uploadToCloudinary(file: Express.Multer.File): Promise<string> {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: 'real_estate_portal',
          resource_type: 'auto', // Detects image vs video
        },
        (error, result) => {
          if (error) {
            this.logger.error(`Cloudinary upload failed: ${error.message}`);
            return reject(new BadRequestException(`Cloudinary upload error: ${error.message}`));
          }
          resolve(result!.secure_url);
        },
      );
      uploadStream.end(file.buffer);
    });
  }

  private async saveLocally(file: Express.Multer.File, req: Request): Promise<string> {
    try {
      // Define local public folder path
      const publicDir = path.join(process.cwd(), 'public');
      const uploadDir = path.join(publicDir, 'uploads');
      
      // Ensure directories exist
      await fs.mkdir(uploadDir, { recursive: true });

      // Generate unique name
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      const ext = path.extname(file.originalname);
      const filename = `${uniqueSuffix}${ext}`;
      
      const filePath = path.join(uploadDir, filename);
      
      // Write buffer to file
      await fs.writeFile(filePath, file.buffer);

      // Return fully qualified local URL
      const host = req.get('host');
      const protocol = req.protocol;
      return `${protocol}://${host}/uploads/${filename}`;
    } catch (error) {
      this.logger.error(`Local file save failed: ${error.message}`);
      throw new BadRequestException(`Failed to save file locally: ${error.message}`);
    }
  }
}
