import { inject, Service } from '@angular/core';
import { GenericService } from '../core/services/generic-serivice';
import { EndPoint } from '../core/models/auth-constant';

@Service()
export class DashService {
    genericService = inject(GenericService);

    getDashboard<T>() {
        return this.genericService.get_api<T>(`${EndPoint.ADMIN_DASHBOARD}`)
    }

}
