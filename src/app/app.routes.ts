import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { AuthGlobalConst } from './core/models/auth-constant';
import { Dashboard } from './pages/dashboard/dashboard';
import { EmpList } from './pages/emp-list/emp-list';
import { Layout } from './pages/layout/layout';
import { Login } from './pages/login/login';
import { Projects } from './pages/projects/projects';
import { Empform } from './pages/empform/empform';
import { Department } from './pages/department/department';
import { LeaveManagement } from './pages/leave-management/leave-management';
import { Profile } from './pages/profile/profile';

const requireLogin: CanActivateFn = () => {
    const router = inject(Router);
    const savedUser = localStorage.getItem(AuthGlobalConst.LOGIN_KEY);

    if (savedUser) {
        try {
            const user: unknown = JSON.parse(savedUser);
            if (
                typeof user === 'object' &&
                user !== null &&
                'employeeName' in user &&
                typeof user.employeeName === 'string'
            ) {
                return true;
            }
        } catch {
            localStorage.removeItem(AuthGlobalConst.LOGIN_KEY);
        }
    }

    return router.createUrlTree(['/login']);
};

export const routes: Routes = [
    { path: '', redirectTo: "login", pathMatch: 'full' },
    { path: "login", component: Login },
    {
        path: 'admin', component: Layout, canActivate: [requireLogin],
        children: [
            { path: "dashboard", component: Dashboard },
            { path: "emp-list", component: EmpList },
            { path: "emp-new", component: Empform },
            { path: "emp-new/:id", component: Empform },
            { path: "projects", component: Projects },
            { path: "departments", component: Department },
            { path: "leave-management", component: LeaveManagement },
            { path: "profile", component: Profile },
        ]
    }
];
