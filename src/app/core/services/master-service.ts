import { inject, Service } from '@angular/core';
import { GenericService } from './generic-serivice';
import { EndPoint } from '../models/auth-constant';
import { of } from 'rxjs';
import { IApiResponse } from '../models/leave';

@Service()
export class MasterService {

    genericService = inject(GenericService);

    getAllParentDepartment() {
        return this.genericService.get_api<any>(`${EndPoint.PARENT_DEPARTMENT}`)
    }

    getAllChildDepartmentById(id: number) {
        return this.genericService.get_api(`${EndPoint.CHILD_DEPARTMENT}/${id}`)
    }

    getAllProjectEmployees<T>() {
        return this.genericService.get_api<IApiResponse<T>>(`${EndPoint.PROJECT}`)
    }

    getAllRoles(){
        // return this.genericService.get_api<any>(`${EndPoint.ALL_ROLES}`)
        return of([
            { roleId: 1, roleName: 'Developer', value: 'Developer' },
            { roleId: 2, roleName: 'Tester', value: 'Tester' },
            { roleId: 3, roleName: 'Manager', value: 'Manager' },
            { roleId: 4, roleName: 'Designer', value: 'Designer' },
            { roleId: 5, roleName: 'HR Manager', value: 'HR Manager' },
            { roleId: 6, roleName: 'Team Lead', value: 'Team Lead' },
            { roleId: 7, roleName: 'Employee', value: 'Employee' }
        ])
    }
}
