import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { RoleGuard } from './role.guard.js';

function contextWithHeaders(headers: Record<string, string>) {
  return {
    switchToHttp: () => ({ getRequest: () => ({ headers }) }),
  } as unknown as ExecutionContext;
}

describe('RoleGuard', () => {
  const guard = new RoleGuard();

  it('lets an admin through', () => {
    expect(guard.canActivate(contextWithHeaders({ role: 'admin' }))).toBe(true);
  });

  it('rejects any other role', () => {
    expect(() => guard.canActivate(contextWithHeaders({ role: 'user' }))).toThrow(UnauthorizedException);
    expect(() => guard.canActivate(contextWithHeaders({}))).toThrow(UnauthorizedException);
  });
});
