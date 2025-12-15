import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { FastifyRequest } from 'fastify';

/**
 * Global Authentication Guard.
 * Verifies the presence and validity of a Bearer token.
 */
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<FastifyRequest>();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException();
    }

    try {
      // SHOWCASE LOGIC:
      // In a real app, verify JWT here (e.g., jwtService.verifyAsync(token))
      // For this showcase, we simulate a valid token for any string containing "SHOWCASE_TOKEN"
      // or a specific test pattern.
      // We will mock the user payload for now.

      if (token !== 'SHOWCASE_TOKEN') {
        // Optionally allow a "real" check if we had a login endpoint.
        throw new Error('Invalid Token');
      }

      // Assign the user to the request object
      // This matches the UserContext interface
      (request as any).user = {
        id: 1, // Mock Admin ID
        email: 'admin@showcase.com',
        userType: 'ADMIN',
        isEnabled: true,
      };
    } catch {
      throw new UnauthorizedException();
    }

    return true;
  }

  private extractTokenFromHeader(request: FastifyRequest): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
