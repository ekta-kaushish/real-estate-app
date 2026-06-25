import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Property } from '../../properties/schemas/property.schema';

export type LeadDocument = Lead & Document;

@Schema({ timestamps: true })
export class Lead {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, trim: true })
  phone: string;

  @Prop({ required: true, lowercase: true, trim: true })
  email: string;

  @Prop({ type: Types.ObjectId, ref: 'Property', default: null, index: true })
  propertyId: Property | Types.ObjectId | null;

  @Prop({ trim: true })
  message: string;

  @Prop({ required: true, index: true, default: 'new', enum: ['new', 'contacted', 'followup', 'closed'] })
  status: string;
}

export const LeadSchema = SchemaFactory.createForClass(Lead);
