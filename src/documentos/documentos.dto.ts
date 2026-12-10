import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { TipoDocumento } from '../generated/prisma/enums.js';

export class SubirDocumentoDto {
  @ApiProperty({ enum: TipoDocumento })
  @IsEnum(TipoDocumento, { message: 'Tipo de documento no válido' })
  tipo!: TipoDocumento;

  @ApiPropertyOptional({ maxLength: 255 })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  observacion?: string;
}
