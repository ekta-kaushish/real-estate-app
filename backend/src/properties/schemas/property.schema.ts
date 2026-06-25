import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PropertyDocument = Property & Document;

@Schema({ timestamps: true })
export class Property {
  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ required: true, unique: true, index: true, lowercase: true, trim: true })
  slug: string;

  @Prop({ required: true, index: true, enum: ['plot', 'house', 'commercial', 'land'] })
  type: string;

  @Prop({ required: true, index: true })
  price: number; // in INR (₹)

  @Prop({ required: true, index: true, trim: true })
  location: string; // e.g., 'Sector 70, Mohali', 'Kharar'

  @Prop({ trim: true })
  address: string;

  @Prop({ trim: true })
  description: string;

  @Prop({ required: true, index: true })
  area: number; // in Sq. Ft.

  @Prop({ default: 0 })
  bedrooms: number;

  @Prop({ default: 0 })
  bathrooms: number;

  @Prop({ type: [String], default: [] })
  amenities: string[];

  @Prop({ type: [String], default: [] })
  images: string[];

  @Prop({ type: [String], default: [] })
  videos: string[];

  @Prop({ default: 0 })
  latitude: number;

  @Prop({ default: 0 })
  longitude: number;

  @Prop({ required: true, index: true, default: 'available', enum: ['available', 'sold'] })
  status: string;

  @Prop({ default: false, index: true })
  isFeatured: boolean;
}

export const PropertySchema = SchemaFactory.createForClass(Property);

// Text Index for full-text search
PropertySchema.index(
  { title: 'text', location: 'text', description: 'text' },
  { weights: { title: 10, location: 5, description: 1 } }
);
