import { inject, Service } from '@angular/core';
import { IProject } from '../core/models/project';
import { Observable } from 'rxjs';
import { GenericService } from '../core/services/generic-serivice';
import { EndPoint } from '../core/models/auth-constant';

@Service()
export class ProjService {
    genericService = inject(GenericService);

    getAllProjects<T>() {
        return this.genericService.get_api<T>(`${EndPoint.ALL_PROJECT}`)
    }

    createNewProject(payload: IProject): Observable<IProject> {
        return this.genericService.post_api<IProject, IProject>(`${EndPoint.CREATE_PROJECT}`, payload)
    }

    updateProject<T>(id: number, payload: T): Observable<T> {
        return this.genericService.put_api<T, any>(`${EndPoint.UPDATE_PROJECT}/${id}`, payload)
    }

    deleteProject<T>(id: number): Observable<T> {
        return this.genericService.delete_api<T>(`${EndPoint.DELETE_PROJECT}/${id}`)
    }

    createNewProjectEmployee<T>(payload: T): Observable<T> {
        return this.genericService.post_api<T, any>(`${EndPoint.CREATE_PROJECT_EMPLOYEE}`, payload)
    }



}
