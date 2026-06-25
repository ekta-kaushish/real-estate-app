import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Lead, LeadDocument } from './schemas/lead.schema';
import { CreateLeadDto } from './dto/lead.dto';
import { MailService } from '../mail/mail.service';
import { Property, PropertyDocument } from '../properties/schemas/property.schema';

@Injectable()
export class LeadsService {
  constructor(
    @InjectModel(Lead.name) private leadModel: Model<LeadDocument>,
    @InjectModel(Property.name) private propertyModel: Model<PropertyDocument>,
    private mailService: MailService,
  ) {}

  async create(createLeadDto: CreateLeadDto): Promise<LeadDocument> {
    const { name, email, phone, message, propertyId } = createLeadDto;
    
    let propertyTitle = undefined;
    let propIdObj = null;

    if (propertyId) {
      const property = await this.propertyModel.findById(propertyId).exec();
      if (property) {
        propertyTitle = property.title;
        propIdObj = property._id;
      }
    }

    const newLead = new this.leadModel({
      name,
      email,
      phone,
      message,
      propertyId: propIdObj,
      status: 'new',
    });

    const savedLead = await newLead.save();

    // Trigger Nodemailer background notification
    // Using fire-and-forget or await, but catch error so it doesn't block lead creation
    this.mailService.sendNewLeadNotification(
      name,
      email,
      phone,
      message || '',
      propertyTitle,
    ).catch(err => {
      console.error('Mail notification background error:', err);
    });

    return savedLead;
  }

  async findAll(): Promise<LeadDocument[]> {
    return this.leadModel
      .find()
      .populate('propertyId', 'title slug price')
      .sort({ createdAt: -1 })
      .exec();
  }

  async updateStatus(id: string, status: string): Promise<LeadDocument> {
    const lead = await this.leadModel.findById(id).exec();
    if (!lead) {
      throw new NotFoundException(`Lead with ID "${id}" not found`);
    }

    lead.status = status;
    return lead.save();
  }

  async getStats() {
    const totalLeads = await this.leadModel.countDocuments();
    const newLeads = await this.leadModel.countDocuments({ status: 'new' });
    const contactedLeads = await this.leadModel.countDocuments({ status: 'contacted' });
    const followupLeads = await this.leadModel.countDocuments({ status: 'followup' });
    const closedLeads = await this.leadModel.countDocuments({ status: 'closed' });

    // Recent inquiries (limit to 5)
    const recentInquiries = await this.leadModel
      .find()
      .populate('propertyId', 'title slug')
      .sort({ createdAt: -1 })
      .limit(5)
      .exec();

    return {
      totalLeads,
      newLeads,
      contactedLeads,
      followupLeads,
      closedLeads,
      recentInquiries,
    };
  }
}
