import { Reflector } from '@nestjs/core';

/** Marks a route that works without a token. Every other route is refused by PermissionGuard. */
export const Public = Reflector.createDecorator<true>();
