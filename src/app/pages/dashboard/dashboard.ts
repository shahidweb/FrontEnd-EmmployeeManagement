import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashService } from '../../services/dash-service';
import { IProject } from '../../core/models/project';
import { EmpModel } from '../../core/models/auth-user';

interface IDashboard {
  totalEmployee: number;
  totalProject: number;
  recentEmployee: EmpModel[];
  recentProjects: IProject[];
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
  });

  ngOnInit() {
    this.getDashboardData();
  }

  getDashboardData() {
    this.dashService.getDashboard<IDashboard>().subscribe({
      next: (data: IDashboard) => {
        this.dashboard.set(data);
      },
      error: (err) => {
        console.error('Error fetching dashboard data:', err);
      },
    });
  }
  
}
