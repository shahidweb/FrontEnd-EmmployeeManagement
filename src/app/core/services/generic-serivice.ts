import { inject, Service } from "@angular/core";
import { environment } from "../../../environments/environment";
import { HttpClient } from "@angular/common/http";


@Service()
export class GenericService {
    http = inject(HttpClient);
    API_URL = environment.local_URL;


    get_api<T>(endpoint: string) {
        return this.http.get<T>(`${this.API_URL}${endpoint}`)
    }

    post_api<T, R>(endPoint: string, payload: R) {
        return this.http.post<T>(`${this.API_URL}${endPoint}`, payload)
    }

    put_api<T, R>(endPoint: string, payload: R) {
        return this.http.put<T>(`${this.API_URL}${endPoint}`, payload)
    }
    patch_api<T, R>(endPoint: string, payload: R) {
        return this.http.patch<T>(`${this.API_URL}${endPoint}`, payload)
    }

    delete_api<T, R = never>(endPoint: string, payload?: R) {
        return this.http.delete<T>(`${this.API_URL}${endPoint}`, payload === undefined ? {} : { body: payload })
    }
}