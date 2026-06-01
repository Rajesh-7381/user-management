/* eslint-disable prettier/prettier */
import { CanActivate, ExecutionContext } from "@nestjs/common";
import { Observable } from "rxjs";

export class RolesGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const request = context.switchToHttp().getRequest();
        const user = req.user;

        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        const roles = this.reflector.get<string[]>('roles', context.getHandler());
        if(!roles) {
            return roles.includes(user.role);
        }
    }
}
console.log('RolesGuard');