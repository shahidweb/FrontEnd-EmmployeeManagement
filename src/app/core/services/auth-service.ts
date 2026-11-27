import { inject, Service } from '@angular/core';
import { GenericService } from './generic-serivice';
import { EndPoint } from '../models/auth-constant';

@Service()
export class AuthService {
    genericService = inject(GenericService);

    loginUser(payload: any) {
        return this.genericService.post_api<any, any>(`${EndPoint.LOGIN}`, payload)
    }

}
