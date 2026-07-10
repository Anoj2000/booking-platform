import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsEmail,
  IsUUID,
  IsOptional,
  Matches,
} from 'class-validator';

export class CreateBookingDto {
  @ApiProperty({ example: 'John Smith' })
  @IsString()
  customerName: string;

  @ApiProperty({ example: 'john@example.com' })
  @IsEmail()
  customerEmail: string;

  @ApiProperty({ example: '+94771234567' })
  @IsString()
  customerPhone: string;

  @ApiProperty({ example: 'b3f1c2e0-1234-4a5b-9c6d-abcdef123456' })
  @IsUUID()
  serviceId: string;

  @ApiProperty({ example: '2026-08-01', description: 'Format: YYYY-MM-DD' })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'bookingDate must be in YYYY-MM-DD format',
  })
  bookingDate: string;

  @ApiProperty({ example: '14:30', description: 'Format: HH:mm (24h)' })
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
    message: 'bookingTime must be in HH:mm 24-hour format',
  })
  bookingTime: string;

  @ApiProperty({ example: 'Please call before arriving', required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}
