import { HttpInterceptorFn } from '@angular/common/http';
import { AuthGlobalConst } from '../models/auth-constant';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const token = JSON.parse(localStorage.getItem(AuthGlobalConst.AUTHORIZATION) || "")

  const cloneReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  })
  return next(cloneReq);
};
