import { PartialType } from '@nestjs/swagger';
import { CreateServiceDto } from './create-service.dto';

// All fields become optional automatically - perfect for PATCH updates
export class UpdateServiceDto extends PartialType(CreateServiceDto) {}
