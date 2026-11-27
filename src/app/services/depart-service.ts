import { inject, Service } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ChildDepartmentPayload, IChildDepartment, IParentDepartment, ParentDepartmentPayload } from '../core/models/department';
import { GenericService } from '../core/services/generic-serivice';
import { EndPoint } from '../core/models/auth-constant';

@Service()
export class DepartService {
     genericService = inject(GenericService);

    getParentDepartment(): Observable<IParentDepartment[]> {
         return this.getList<IParentDepartment>(`${EndPoint.PARENT_DEPARTMENT}`);
    }

    getChildDepartments(parentId: number): Observable<IChildDepartment[]> {
         return this.getList<IChildDepartment>(
            `${EndPoint.CHILD_DEPARTMENT_BY_PARENTID}?deptId=${parentId}`,
        );
    }

    createParentDepartment(payload: ParentDepartmentPayload): Observable<unknown> {
        return this.genericService.post_api<unknown, ParentDepartmentPayload>(
            EndPoint.CREATE_PARENT_DEPARTMENT,
            payload,
        );
    }

    updateParentDepartment(payload: ParentDepartmentPayload): Observable<unknown> {
        return this.genericService.put_api<unknown, ParentDepartmentPayload>(
            EndPoint.UPDATE_PARENT_DEPARTMENT,
            payload,
        );
    }

    deleteParentDepartment(payload: ParentDepartmentPayload): Observable<unknown> {
        return this.genericService.delete_api<unknown, ParentDepartmentPayload>(
            EndPoint.DELETE_PARENT_DEPARTMENT,
            payload,
        );
    }

    createChildDepartment(payload: ChildDepartmentPayload): Observable<unknown> {
        return this.genericService.post_api<unknown, ChildDepartmentPayload>(
            EndPoint.CREATE_CHILD_DEPARTMENT,
            payload,
        );
    }

    updateChildDepartment(payload: ChildDepartmentPayload): Observable<unknown> {
        return this.genericService.put_api<unknown, ChildDepartmentPayload>(
            EndPoint.UPDATE_CHILD_DEPARTMENT,
            payload,
        );
    }

    deleteChildDepartment(payload: ChildDepartmentPayload): Observable<unknown> {
        return this.genericService.delete_api<unknown, ChildDepartmentPayload>(
            EndPoint.DELETE_CHILD_DEPARTMENT,
            payload,
        );
    }

    private getList<T>(endpoint: string): Observable<T[]> {
        return this.genericService.get_api<T[] | { data: T[] }>(endpoint).pipe(
            map((response) => {
                if (Array.isArray(response)) return response;
                if (response && typeof response === 'object' && Array.isArray(response.data)) {
                    return response.data;
                }
                throw new Error(`Unexpected list response from ${endpoint}.`);
            }),
        );
    }
}
