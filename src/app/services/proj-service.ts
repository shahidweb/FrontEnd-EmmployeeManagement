import { inject, Service } from '@angular/core';
import { IProject } from '../core/models/project';
import { Observable } from 'rxjs';
import { GenericService } from '../core/services/generic-serivice';
import { EndPoint } from '../core/models/auth-constant';
import { IApiResponse } from '../core/models/leave';

@Service()
export class ProjService {
    genericService = inject(GenericService);

    getAllProjects<T>() {
        return this.genericService.get_api<IApiResponse<T>>(`${EndPoint.PROJECT}`)
    }

    createNewProject(payload: IProject): Observable<IProject> {
        return this.genericService.post_api<IProject, IProject>(`${EndPoint.PROJECT}`, payload)
    }

    updateProject<T>(id: number, payload: T): Observable<T> {
        return this.genericService.put_api<T, any>(`${EndPoint.PROJECT}/${id}`, payload)
    }

    deleteProject<T>(id: number): Observable<T> {
        return this.genericService.delete_api<T>(`${EndPoint.PROJECT}/${id}`)
    }

    createNewProjectEmployee<T>(payload: T): Observable<T> {
        return this.genericService.post_api<T, any>(`${EndPoint.PROJECT_EMPLOYEE}`, payload)
    }



}
