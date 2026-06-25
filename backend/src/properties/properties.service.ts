import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Property, PropertyDocument } from './schemas/property.schema';
import { CreatePropertyDto, UpdatePropertyDto, FilterPropertyDto } from './dto/property.dto';

@Injectable()
export class PropertiesService {
  constructor(
    @InjectModel(Property.name) private propertyModel: Model<PropertyDocument>,
  ) {}

  private slugify(text: string): string {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')
      .replace(/[^\w\-]+/g, '')
      .replace(/\-\-+/g, '-');
  }

  private async generateUniqueSlug(title: string): Promise<string> {
    const baseSlug = this.slugify(title);
    let slug = baseSlug;
    let counter = 1;
    
    while (await this.propertyModel.findOne({ slug })) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }
    return slug;
  }

  async create(createPropertyDto: CreatePropertyDto): Promise<PropertyDocument> {
    const slug = await this.generateUniqueSlug(createPropertyDto.title);
    const newProperty = new this.propertyModel({
      ...createPropertyDto,
      slug,
    });
    return newProperty.save();
  }

  async findAll(filters: FilterPropertyDto) {
    const query: any = {};

    if (filters.search) {
      const searchRegex = new RegExp(filters.search, 'i');
      query.$or = [
        { title: searchRegex },
        { location: searchRegex },
        { description: searchRegex },
        { address: searchRegex },
      ];
    }

    if (filters.type) {
      query.type = filters.type;
    }

    if (filters.location) {
      query.location = new RegExp(filters.location, 'i');
    }

    if (filters.status) {
      query.status = filters.status;
    }

    if (filters.minPrice || filters.maxPrice) {
      query.price = {};
      if (filters.minPrice) query.price.$gte = Number(filters.minPrice);
      if (filters.maxPrice) query.price.$lte = Number(filters.maxPrice);
    }

    if (filters.bedrooms) {
      query.bedrooms = Number(filters.bedrooms);
    }

    if (filters.minArea || filters.maxArea) {
      query.area = {};
      if (filters.minArea) query.area.$gte = Number(filters.minArea);
      if (filters.maxArea) query.area.$lte = Number(filters.maxArea);
    }

    if (filters.isFeatured) {
      query.isFeatured = filters.isFeatured === 'true';
    }

    // Sort setup
    let sortObj: any = { createdAt: -1 }; // default: latest
    if (filters.sort) {
      if (filters.sort === 'price_asc') {
        sortObj = { price: 1 };
      } else if (filters.sort === 'price_desc') {
        sortObj = { price: -1 };
      }
    }

    // Pagination
    const page = Math.max(1, Number(filters.page || 1));
    const limit = Math.max(1, Number(filters.limit || 9));
    const skip = (page - 1) * limit;

    const total = await this.propertyModel.countDocuments(query);
    const items = await this.propertyModel
      .find(query)
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .exec();

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getFeatured(): Promise<PropertyDocument[]> {
    return this.propertyModel.find({ isFeatured: true, status: 'available' }).sort({ createdAt: -1 }).limit(6).exec();
  }

  async findOneBySlug(slug: string): Promise<PropertyDocument> {
    const property = await this.propertyModel.findOne({ slug }).exec();
    if (!property) {
      throw new NotFoundException(`Property with slug "${slug}" not found`);
    }
    return property;
  }

  async findOneById(id: string): Promise<PropertyDocument> {
    const property = await this.propertyModel.findById(id).exec();
    if (!property) {
      throw new NotFoundException(`Property not found`);
    }
    return property;
  }

  async update(id: string, updatePropertyDto: UpdatePropertyDto): Promise<PropertyDocument> {
    const property = await this.findOneById(id);
    
    const updateData: any = { ...updatePropertyDto };
    if (updatePropertyDto.title && updatePropertyDto.title !== property.title) {
      updateData.slug = await this.generateUniqueSlug(updatePropertyDto.title);
    }

    const updated = await this.propertyModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .exec();

    if (!updated) {
      throw new NotFoundException(`Property update failed`);
    }
    return updated;
  }

  async remove(id: string): Promise<void> {
    const result = await this.propertyModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Property not found`);
    }
  }

  async getSimilar(slug: string): Promise<PropertyDocument[]> {
    const current = await this.findOneBySlug(slug);
    
    // Find properties of same type, or close locations, excluding current
    return this.propertyModel
      .find({
        _id: { $ne: current._id },
        type: current.type,
        status: 'available',
      })
      .sort({ createdAt: -1 })
      .limit(3)
      .exec();
  }

  async getStats() {
    const totalProperties = await this.propertyModel.countDocuments();
    const availableProperties = await this.propertyModel.countDocuments({ status: 'available' });
    const soldProperties = await this.propertyModel.countDocuments({ status: 'sold' });

    return {
      totalProperties,
      availableProperties,
      soldProperties,
    };
  }
}
