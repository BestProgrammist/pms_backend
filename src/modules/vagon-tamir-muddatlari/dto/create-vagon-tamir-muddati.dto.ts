// src/vagon-tamir-muddatlari/dto/create-vagon-tamir-muddati.dto.ts
import { IsNumber, IsString, IsOptional, Min, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IstamirType } from '../entities/vagon-tamir-muddati.entity';

export class CreateVagonTamirMuddatiDto {
  @ApiProperty({ description: 'Vagon turi ID', example: 1 })
  @IsNumber()
  vagonTuriId: number;

  @ApiProperty({ description: 'Tamir turi ID', example: 1 })
  @IsNumber()
  tamirTuriId: number;

  @ApiProperty({ description: 'Muddat (oy)', example: 12 })
  @IsNumber()
  muddatOy?: number;

  @ApiProperty({ description: 'Maksimal km', example: 50000 })
  @IsNumber()
  maksimalKm?: number;

  @ApiPropertyOptional({ description: 'Izoh', example: 'Har yili majburiy tekshiruv' })
  @IsOptional()
  @IsString()
  izoh?: string;

  @ApiProperty({ 
      description: 'Ta\'mitga kirish turi', 
      example: IstamirType.VAQT, 
      enum: IstamirType 
    })
  @IsEnum(IstamirType)
  tamirType: IstamirType;
  
}
