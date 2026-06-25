import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter;
  private readonly logger = new Logger(MailService.name);

  constructor(private configService: ConfigService) {
    const host = this.configService.get<string>('SMTP_HOST');
    const port = this.configService.get<number>('SMTP_PORT') || 587;
    const user = this.configService.get<string>('SMTP_USER');
    const pass = this.configService.get<string>('SMTP_PASS');

    // Create transporter
    this.transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465, // true for 465, false for other ports
      auth: {
        user,
        pass,
      },
    });
  }

  async sendNewLeadNotification(
    customerName: string,
    customerEmail: string,
    customerPhone: string,
    message: string,
    propertyName?: string,
  ): Promise<boolean> {
    const fromEmail = this.configService.get<string>('FROM_EMAIL') || 'noreply@propertydealer.com';
    const toEmail = this.configService.get<string>('TO_EMAIL') || 'admin@propertydealer.com';

    const subject = `New Property Inquiry - ${customerName}`;
    const propertyInfo = propertyName ? `<p><strong>Property Interested In:</strong> ${propertyName}</p>` : '';

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
        <h2 style="color: #1a365d; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; margin-top: 0;">New Property Inquiry Received</h2>
        <p>Hello Admin,</p>
        <p>You have received a new inquiry from the website. Here are the customer's details:</p>
        
        <table style="width: 100%; border-collapse: collapse; margin-top: 15px; margin-bottom: 15px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; width: 150px; color: #4a5568;">Customer Name:</td>
            <td style="padding: 8px 0; color: #2d3748;">${customerName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #4a5568;">Phone Number:</td>
            <td style="padding: 8px 0; color: #2d3748;"><a href="tel:${customerPhone}">${customerPhone}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold; color: #4a5568;">Email Address:</td>
            <td style="padding: 8px 0; color: #2d3748;"><a href="mailto:${customerEmail}">${customerEmail}</a></td>
          </tr>
        </table>
        
        ${propertyInfo}
        
        <div style="background-color: #f7fafc; padding: 15px; border-left: 4px solid #3182ce; border-radius: 4px; margin-top: 20px;">
          <p style="margin: 0; font-weight: bold; color: #4a5568; margin-bottom: 5px;">Customer Message:</p>
          <p style="margin: 0; color: #2d3748; line-height: 1.5; font-style: italic;">"${message || 'No message provided.'}"</p>
        </div>
        
        <p style="margin-top: 30px; font-size: 12px; color: #718096; border-top: 1px solid #e2e8f0; padding-top: 15px; text-align: center;">
          This inquiry was sent automatically from your Real Estate Portal.
        </p>
      </div>
    `;

    try {
      // For local development, check if credentials are dummy, log to console
      if (
        this.configService.get<string>('SMTP_USER') === 'dummy_user' ||
        !this.configService.get<string>('SMTP_HOST')
      ) {
        this.logger.log('--- LOCAL SMTP FALLBACK LOG ---');
        this.logger.log(`From: ${fromEmail}`);
        this.logger.log(`To: ${toEmail}`);
        this.logger.log(`Subject: ${subject}`);
        this.logger.log(`Message Details:
Name: ${customerName}
Phone: ${customerPhone}
Email: ${customerEmail}
Property: ${propertyName || 'None'}
Message: ${message}`);
        this.logger.log('--------------------------------');
        return true;
      }

      await this.transporter.sendMail({
        from: `Property Dealer <${fromEmail}>`,
        to: toEmail,
        subject,
        html: htmlContent,
      });

      this.logger.log(`Email notification successfully sent for lead: ${customerName}`);
      return true;
    } catch (error) {
      this.logger.error(`Failed to send email notification: ${error.message}`);
      // Return true to avoid breaking the Lead generation workflow if the SMTP credentials are misconfigured
      return false;
    }
  }
}
