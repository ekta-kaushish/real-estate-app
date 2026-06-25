import { IsString, IsNotEmpty, IsEmail, IsOptional, IsEnum } from 'class-validator';

export class CreateLeadDto {
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'Phone number is required' })
  phone: string;

  @IsEmail({}, { message: 'Please enter a valid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  @IsString()
  @IsOptional()
  propertyId?: string;

  @IsString()
  @IsOptional()
  message?: string;
}

export class UpdateLeadStatusDto {
  @IsEnum(['new', 'contacted', 'followup', 'closed'], {
    message: 'Status must be new, contacted, followup, or closed',
  })
  @IsNotEmpty({ message: 'Status is required' })
  status: string;
}
