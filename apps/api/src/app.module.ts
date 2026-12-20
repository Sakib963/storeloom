import { Module } from '@nestjs/common';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { ErrorFilter } from './common/error.filter.js';
import { PermissionGuard } from './common/permission.guard.js';
import { HealthModule } from './health/health.module.js';

@Module({
  imports: [HealthModule],
  providers: [
    { provide: APP_GUARD, useClass: PermissionGuard },
    { provide: APP_FILTER, useClass: ErrorFilter },
  ],
})
export class AppModule {}
