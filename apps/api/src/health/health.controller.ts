import { Controller, Get } from '@nestjs/common';
import { Public } from '../common/public.decorator.js';

@Controller('health')
export class HealthController {
  @Get()
  @Public(true)
  check() {
    return { status: 'ok' };
  }
}
