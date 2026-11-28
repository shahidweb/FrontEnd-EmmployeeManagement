import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EmpModel, IChildList, IParentList, IRole } from '../../core/models/auth-user';
import { FormsModule, NgForm } from '@angular/forms';
import { EmpService } from '../../services/emp-service';
import { MasterService } from '../../core/services/master-service';

@Component({
  imports: [RouterLink, FormsModule],
  selector: 'app-empform',
  styleUrl: './empform.css',
  templateUrl: './empform.html',
})
export class Empform implements OnInit {

  id: number = 0;
  empForm: EmpModel = new EmpModel();

  allRoles: WritableSignal<IRole[]> = signal([]);
  allParentList: WritableSignal<IParentList[]> = signal([]);
  allChildList: WritableSignal<IChildList[]> = signal([]);

  constructor(private empService: EmpService, private masterService: MasterService, private route: ActivatedRoute, private router: Router) {
    this.id = this.route.snapshot.params['id'];
  }

  ngOnInit(): void {
    this.getAllParent();
    this.getAllRoles();
    if (this.id) {
      this.getEmpById();
    }
  }

  getEmpById() {
    this.empService.getEmployeeById<EmpModel>(this.id).subscribe({
      next: (res) => {
        const emp = res.data;
        if (emp) {
          this.empForm = emp;
          this.getChildDepartment({ target: { value: emp.deptId } });
        }
      }
    })
  }

  getAllParent() {
    this.masterService.getAllParentDepartment().subscribe({
      next: (res: any) => {
        this.allParentList.set(res.data)
      },
      error: (err) => console.warn(err.message)
    })
  }

  getChildDepartment(event: any) {
    const value = event.target.value;
    this.masterService.getAllChildDepartmentById(value).subscribe({
      next: (res: any) => {
        this.allChildList.set(res.data)
      },
      error: (err) => console.warn(err.message)
    })
  }

  getAllRoles() {
    this.masterService.getAllRoles().subscribe({
      next: (res: any) => {
        console.log(res)
        this.allRoles.set(res)
      },
      error: (err) => console.warn(err.message)
    })
  }

  onAddUpdateEmp(form: NgForm) {
    if (form.invalid) {
      console.warn('form is not valid; Please check');
      return;
    }
    const payload: any = { ...this.empForm }
    if (payload.employeeId === 0) {
      payload.createdAt = new Date().toISOString();
    }

    payload.deptId = +payload.deptId;
    delete payload.employeeId;
    delete payload.createdAt;

    let formObs$ = this.empForm.employeeId > 0 ?
      this.empService.updateEmployee(payload, this.empForm.employeeId) :
      this.empService.createNewEmployee(payload);
    formObs$.subscribe({
      next: (res) => {
        this.router.navigate(['/admin/emp-list'])
      },
      error: ((err) => {
        console.log(err.message)
      })
    })
  }

}
