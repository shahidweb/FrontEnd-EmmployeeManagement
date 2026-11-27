import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashService } from '../../services/dash-service';
import { IProject } from '../../core/models/project';
import { EmpModel } from '../../core/models/auth-user';
import { DEPARTMENT_MAP } from '../../core/models/department.constants';

interface dashboardResponse {
  data: IDashboard,
  message: string,
  success: boolean
}
interface IDashboard {
  totalEmployee: number;
  totalProject: number;
  recentEmployee: EmpModel[];
  recentProjects: IProject[];
  createDate:any,
}

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  dashService = inject(DashService);
  dashboard = signal<IDashboard>({
    totalEmployee: 0,
    totalProject: 0,
    recentEmployee: [] as EmpModel[],
    recentProjects: [] as IProject[],
    createDate:''
  });
  DEPARTMENTS = DEPARTMENT_MAP

  ngOnInit() {
    this.getDashboardData();
  }

  getDashboardData() {
    this.dashService.getDashboard<dashboardResponse>().subscribe({
      next: (res: dashboardResponse) => {
        this.dashboard.set(res.data);
      },
      error: (err) => {
        console.error('Error fetching dashboard data:', err);
      },
    });
  }

}
