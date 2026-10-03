import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class RoleGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request: Request = context.switchToHttp().getRequest();
    const role = request.headers.get('role');
    
    if (role !== 'admine'){
      throw new UnauthorizedException('Your are not allowed to perform this action');
    }
    
    return true;
  }
}
