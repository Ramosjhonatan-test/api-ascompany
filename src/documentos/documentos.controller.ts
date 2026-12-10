import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Post,
  StreamableFile,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { memoryStorage } from 'multer';
import { Permisos } from '../comun/decoradores.js';
import { TAMANO_MAXIMO } from './almacen.js';
import { SubirDocumentoDto } from './documentos.dto.js';
import { DocumentosService } from './documentos.service.js';

/** Un solo archivo por solicitud; su contenido se valida en el servicio antes de guardarlo. */
const ArchivoUnico = () =>
  UseInterceptors(
    FileInterceptor('archivo', {
      storage: memoryStorage(),
      limits: { fileSize: TAMANO_MAXIMO, files: 1, fields: 4 },
    }),
  );

@ApiTags('Documentos del expediente')
@ApiBearerAuth()
@Controller()
export class DocumentosController {
  constructor(private readonly documentos: DocumentosService) {}

  @Get('clientes/:id/documentos')
  @Permisos('clientes.ver')
  deCliente(@Param('id', ParseIntPipe) id: number) {
    return this.documentos.expediente('cliente', id);
  }

  @Post('clientes/:id/documentos')
  @Permisos('clientes.gestionar')
  @ApiConsumes('multipart/form-data')
  @ArchivoUnico()
  subirDeCliente(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: SubirDocumentoDto,
    @UploadedFile() archivo?: Express.Multer.File,
  ) {
    return this.documentos.subir(
      'cliente',
      id,
      dto.tipo,
      archivo,
      dto.observacion,
    );
  }

  @Get('garantes/:id/documentos')
  @Permisos('clientes.ver')
  deGarante(@Param('id', ParseIntPipe) id: number) {
    return this.documentos.expediente('garante', id);
  }

  @Post('garantes/:id/documentos')
  @Permisos('clientes.gestionar')
  @ApiConsumes('multipart/form-data')
  @ArchivoUnico()
  subirDeGarante(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: SubirDocumentoDto,
    @UploadedFile() archivo?: Express.Multer.File,
  ) {
    return this.documentos.subir(
      'garante',
      id,
      dto.tipo,
      archivo,
      dto.observacion,
    );
  }

  @Get('prestamos/:id/expediente')
  @Permisos('prestamos.ver')
  dePrestamo(@Param('id', ParseIntPipe) id: number) {
    return this.documentos.expedientePrestamo(id);
  }

  @Get('documentos/:id/archivo')
  @Permisos('clientes.ver')
  async ver(@Param('id', ParseIntPipe) id: number) {
    const { documento, contenido } = await this.documentos.archivo(id);
    return new StreamableFile(contenido, {
      type: documento.mimeType,
      disposition: `inline; filename*=UTF-8''${encodeURIComponent(documento.nombreOriginal)}`,
      length: contenido.length,
    });
  }

  @Delete('documentos/:id')
  @Permisos('clientes.gestionar')
  @HttpCode(204)
  async eliminar(@Param('id', ParseIntPipe) id: number) {
    await this.documentos.eliminar(id);
  }
}
