import { Injectable, OnApplicationBootstrap, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';

import { User, UserDocument } from '../auth/schemas/user.schema';
import { Property, PropertyDocument } from '../properties/schemas/property.schema';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(Property.name) private propertyModel: Model<PropertyDocument>,
  ) {}

  async onApplicationBootstrap() {
    this.logger.log('Checking if database needs seeding...');
    await this.seedAdmin();
    await this.seedProperties();
  }

  private async seedAdmin() {
    const adminCount = await this.userModel.countDocuments();
    if (adminCount === 0) {
      this.logger.log('No administrator found. Creating default admin...');
      const hashedPassword = await bcrypt.hash('Admin@123', 10);
      const defaultAdmin = new this.userModel({
        email: 'admin@realestate.com',
        password: hashedPassword,
        name: 'Super Admin Property Dealer',
        role: 'admin',
      });
      await defaultAdmin.save();
      this.logger.log('Default administrator created successfully: admin@realestate.com / Admin@123');
    } else {
      this.logger.log('Admin account already exists.');
    }
  }

  private async seedProperties() {
    const propertyCount = await this.propertyModel.countDocuments();
    if (propertyCount === 0) {
      this.logger.log('No properties found. Seeding sample properties...');

      const sampleProperties = [
        {
          title: '3 BHK Modern Luxury Villa',
          slug: '3-bhk-modern-luxury-villa-kharar',
          type: 'house',
          price: 7500000, // ₹75 Lakh
          location: 'Sunny Enclave, Kharar',
          address: 'House No. 1204, Sector 125, Sunny Enclave, Kharar, Punjab',
          description: 'A beautiful newly constructed 3 BHK duplex villa in Sunny Enclave, Kharar. Features modular kitchen, wooden flooring in master bedroom, premium sanitary fittings, and close proximity to markets and schools.',
          area: 1800, // Sq. Ft.
          bedrooms: 3,
          bathrooms: 3,
          amenities: ['Modular Kitchen', 'Gated Community', 'Car Parking', 'Park Facing', 'Power Backup'],
          images: [
            'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
          ],
          videos: [],
          latitude: 30.7482,
          longitude: 76.6414,
          status: 'available',
          isFeatured: true,
        },
        {
          title: 'Residential Plot in Sector 82',
          slug: 'residential-plot-sector-82-mohali',
          type: 'plot',
          price: 12000000, // ₹1.2 Crore
          location: 'JLPL Sector 82, Mohali',
          address: 'Plot No. 450, JLPL Sector 82, IT City, Mohali, Punjab',
          description: 'Premium North-facing 200 sq. yard (1800 sq. ft.) residential plot available for sale in JLPL Sector 82, Mohali. Excellent location near IT park with 40-feet wide roads, immediate registry and possession. Ready for construction.',
          area: 1800,
          bedrooms: 0,
          bathrooms: 0,
          amenities: ['40 Ft Road', 'Sewerage Connection', 'Water Supply', 'Street Lights'],
          images: [
            'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'
          ],
          videos: [],
          latitude: 30.6692,
          longitude: 76.7198,
          status: 'available',
          isFeatured: true,
        },
        {
          title: 'Prime Commercial Office Space',
          slug: 'prime-commercial-office-space-sector-17',
          type: 'commercial',
          price: 25000000, // ₹2.5 Crore
          location: 'Sector 17, Chandigarh',
          address: 'SCO 45-46, First Floor, Sector 17-C, Chandigarh',
          description: 'A fully furnished prime commercial office space situated in the heart of Chandigarh (Sector 17). Features reception area, 2 cabins, 15 workstations, conference room, pantry, and central air conditioning.',
          area: 1500,
          bedrooms: 0,
          bathrooms: 2,
          amenities: ['Air Conditioning', 'Power Backup', 'Pantry', 'CCTV Security', 'Lift Access'],
          images: [
            'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
          ],
          videos: [],
          latitude: 30.7415,
          longitude: 76.7831,
          status: 'available',
          isFeatured: true,
        },
        {
          title: '5 BHK Luxury Royal Villa',
          slug: '5-bhk-luxury-royal-villa-sector-68',
          type: 'house',
          price: 34000000, // ₹3.4 Crore
          location: 'Sector 68, Mohali',
          address: 'Kothi 890, Sector 68, Mohali, Punjab',
          description: 'Ultra-luxurious 5 BHK independent house built on a 10-Marla plot in Sector 68, Mohali. Modern design architecture, spacious drawing room, modular kitchen with chimney, false ceiling, LED lights, and servant quarters.',
          area: 3600,
          bedrooms: 5,
          bathrooms: 5,
          amenities: ['Modular Kitchen', 'Car Parking', 'CCTV Security', 'Servant Room', 'Wood Work', 'Terrace Garden'],
          images: [
            'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'
          ],
          videos: [],
          latitude: 30.6896,
          longitude: 76.7328,
          status: 'available',
          isFeatured: false,
        },
        {
          title: 'Agricultural Land / Farm Land',
          slug: 'agricultural-land-farm-land-banur',
          type: 'land',
          price: 18000000, // ₹1.8 Crore
          location: 'Banur Highway, Mohali',
          address: 'Village Land, Near Banur-Teur Road, Mohali, Punjab',
          description: '2 Acres of prime fertile agricultural land situated close to the Banur-Kharar National Highway. Features include direct tubewell water access, wide connectivity path, clear title, and ideal for farmhouses or organic farming.',
          area: 87120, // 2 Acres in Sq. Ft.
          bedrooms: 0,
          bathrooms: 0,
          amenities: ['Tubewell Water', 'Road Frontage', 'Fencing'],
          images: [
            'https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?auto=format&fit=crop&w=800&q=80'
          ],
          videos: [],
          latitude: 30.5786,
          longitude: 76.7214,
          status: 'available',
          isFeatured: false,
        },
        {
          title: 'Retail Shop in Commercial Plaza',
          slug: 'retail-shop-commercial-plaza-zirakpur',
          type: 'commercial',
          price: 4500000, // ₹45 Lakh
          location: 'VIP Road, Zirakpur',
          address: 'Shop No. G-12, Ground Floor, Royal Plaza, VIP Road, Zirakpur, Punjab',
          description: 'Ground floor high-footfall retail commercial shop for sale on VIP Road, Zirakpur. Great rental income potential, glass front elevation, immediate possession. Best suited for showrooms, clothing retail, or salons.',
          area: 350,
          bedrooms: 0,
          bathrooms: 1,
          amenities: ['Ground Floor', 'Glass Frontage', '24/7 Security', 'Common Parking'],
          images: [
            'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=800&q=80'
          ],
          videos: [],
          latitude: 30.6425,
          longitude: 76.8262,
          status: 'sold', // This one is seeded as sold to test filters and admin stats
          isFeatured: false,
        }
      ];

      await this.propertyModel.insertMany(sampleProperties);
      this.logger.log(`${sampleProperties.length} sample properties seeded successfully.`);
    } else {
      this.logger.log('Database already has properties. Seeding skipped.');
    }
  }
}
