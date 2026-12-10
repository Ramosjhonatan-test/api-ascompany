import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { IsString, Matches, MaxLength, MinLength } from 'class-validator';
import type { UsuarioSesion } from '../comun/contexto.js';
import {
  PermitirSinCambioPassword,
  Publico,
  UsuarioActual,
} from '../comun/decoradores.js';
import { AuthService } from './auth.service.js';
import { MENSAJE_PASSWORD, REGEX_PASSWORD } from './password.js';

class LoginDto {
  @IsString() @MinLength(1) @MaxLength(40) username: string;
  @IsString() @MinLength(1) @MaxLength(72) password: string;
}

class CambiarPasswordDto {
  @IsString() @MaxLength(72) actual: string;
  @IsString()
  @Matches(REGEX_PASSWORD, { message: MENSAJE_PASSWORD })
  nueva: string;
}

@ApiTags('Autenticación')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  /** Inicio de sesión. Máximo 5 intentos por minuto por IP (OWASP A07). */
  @Post('login')
  @Publico()
  @HttpCode(200)
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto.username.trim(), dto.password);
  }

  @Get('perfil')
  @ApiBearerAuth()
  @PermitirSinCambioPassword()
  perfil(@UsuarioActual() u: UsuarioSesion) {
    return this.auth.perfil(u.id);
  }

  @Post('cambiar-password')
  @ApiBearerAuth()
  @HttpCode(200)
  @PermitirSinCambioPassword()
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  cambiarPassword(
    @UsuarioActual() u: UsuarioSesion,
    @Body() dto: CambiarPasswordDto,
  ) {
    return this.auth.cambiarPassword(u.id, dto.actual, dto.nueva);
  }
}
