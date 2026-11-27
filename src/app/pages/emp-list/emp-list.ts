import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { IAuthUser } from '../../core/models/auth-user';
import { EmpService } from '../../services/emp-service';

@Component({
  imports: [RouterLink, AsyncPipe],
  selector: 'app-emp-list',
  styleUrl: './emp-list.css',
  templateUrl: './emp-list.html',
})
export class EmpList {
  empList!: IAuthUser[]

  allEmpList$: Observable<IAuthUser[]> = new Observable<IAuthUser[]>

  constructor(private empService: EmpService) {
    this.getAllEmp();
  }

  getAllEmp() {
    this.allEmpList$ = this.empService.getAllEmployees();
  }

  onDeleteEmp(employeeId: number) {
    if (employeeId <= 0) {
      console.warn('Employee Id is not valid; Please check');
      return;
    }
    this.empService.deleteEmployee(employeeId).subscribe({
      next: (res) => {
        this.allEmpList$ = this.empService.getAllEmployees();
      },
      error: ((err) => {
        console.log(err.message)
      })
    })
  }

}
