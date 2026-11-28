import { inject, Service } from '@angular/core';
import { EmpModel } from '../core/models/auth-user';
import { map, Observable } from 'rxjs';
import { GenericService } from '../core/services/generic-serivice';
import { EndPoint } from '../core/models/auth-constant';
import { IApiResponse } from '../core/models/leave';

@Service()
export class EmpService {

    genericService = inject(GenericService);

    getAllEmployees<T>() {
        return this.genericService.get_api<IApiResponse<T>>(`${EndPoint.EMPLOYEE}`).pipe(
            map((res:any)=>res.data.employees)
        )
    }

    getEmployeeById<T>(id: number) {
        return this.genericService.get_api<IApiResponse<T>>(`${EndPoint.EMPLOYEE}/${id}`)
    }

    createNewEmployee(payload: EmpModel): Observable<EmpModel> {
        return this.genericService.post_api<EmpModel, EmpModel>(`${EndPoint.EMPLOYEE}`, payload)
    }

    updateEmployee(payload: EmpModel, id: number): Observable<EmpModel> {
        return this.genericService.put_api<EmpModel, EmpModel>(`${EndPoint.EMPLOYEE}/${id}`, payload)
    }
    
    deleteEmployee(id: number): Observable<any> {
        return this.genericService.delete_api<any >(`${EndPoint.EMPLOYEE}/${id}`)
    }

}
