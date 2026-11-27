import { inject, Service } from '@angular/core';
import { EmpModel } from '../core/models/auth-user';
import { Observable } from 'rxjs';
import { GenericService } from '../core/services/generic-serivice';
import { EndPoint } from '../core/models/auth-constant';

@Service()
export class EmpService {

    genericService = inject(GenericService);

    getAllEmployees<T>() {
        return this.genericService.get_api<T>(`${EndPoint.ALL_EMPLOYEES}`)
    }

    getEmployeeById<T>(id: number) {
        return this.genericService.get_api<T>(`${EndPoint.EMPLOYEE}/${id}`)
    }

    createNewEmployee(payload: EmpModel): Observable<EmpModel> {
        return this.genericService.post_api<EmpModel, EmpModel>(`${EndPoint.CREATE_EMPLOYEE}`, payload)
    }

    updateEmployee(payload: EmpModel, id: number): Observable<EmpModel> {
        return this.genericService.put_api<EmpModel, EmpModel>(`${EndPoint.UPDATE_EMPLOYEE}/${id}`, payload)
    }
    
    deleteEmployee(id: number): Observable<any> {
        return this.genericService.delete_api<any >(`${EndPoint.DELETE_EMPLOYEE}/${id}`)
    }

}
