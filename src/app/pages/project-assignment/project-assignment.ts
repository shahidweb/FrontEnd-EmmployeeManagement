import { DatePipe, DOCUMENT } from '@angular/common';
import { ChangeDetectorRef, Component, Input, OnDestroy, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmpModel } from '../../core/models/auth-user';
import { IProject } from '../../core/models/project';
import { ProjService } from '../../services/proj-service';
import { MasterService } from '../../core/services/master-service';

interface EmployeeProjectAssignment {
  empProjectId: number;
  projectId: number;
  empId: number;
  employeeName?: string;
  assignedDate: string;
  role: string;
  isActive: boolean;
}

@Component({
  imports: [DatePipe, ReactiveFormsModule],
  selector: 'app-project-assignment',
  styleUrl: './project-assignment.css',
  templateUrl: './project-assignment.html',
})
export class ProjectAssignment implements OnDestroy {
  @Input({ required: true }) project!: IProject;
  @Input() employees: EmpModel[] = [];

  showAssignmentModal = false;
  assignmentForm: FormGroup = new FormGroup({});

  projectEmployeeAssignments = signal<EmployeeProjectAssignment[]>([]);

  currentProjectEmp: EmployeeProjectAssignment[] = [];

  private previousBodyOverflow = '';
  private readonly document = inject(DOCUMENT);
  private readonly proService = inject(ProjService);
  private readonly masterService = inject(MasterService);

  constructor(private cd: ChangeDetectorRef) {
    this.initializeAssignmentForm();
  }

  initializeAssignmentForm() {
    this.assignmentForm = new FormGroup({
      empProjectId: new FormControl(0),
      projectId: new FormControl(0),
      empId: new FormControl(0, Validators.required),
      assignedDate: new FormControl(this.today(), Validators.required),
      role: new FormControl('', Validators.required),
      isActive: new FormControl(true),
    });
  }

  openAssignmentModal() {
    this.assignmentForm.reset({
      empProjectId: 0,
      projectId: this.project.projectId,
      empId: 0,
      assignedDate: this.today(),
      role: '',
      isActive: true,
    });
    this.showAssignmentModal = true;
    this.previousBodyOverflow = this.document.body.style.overflow;
    this.document.body.style.overflow = 'hidden';
    this.currentProjectEmp.length=== 0 && this.getProjectEmployeeAssignments();
    this.currentProjectEmp = this.filterAssignmentsByProject(this.project.projectId);
  }

  closeAssignmentModal() {
    this.showAssignmentModal = false;
    this.document.body.style.overflow = this.previousBodyOverflow;
    this.cd.detectChanges(); 
  }

  getProjectEmployeeAssignments() {
    this.masterService.getAllProjectEmployees<EmployeeProjectAssignment[]>()
      .subscribe((res) => {
        this.projectEmployeeAssignments.set(res.data);
      });
  }

  filterAssignmentsByProject(projectId: number): EmployeeProjectAssignment[] {
    return this.projectEmployeeAssignments().filter((assignment) => assignment.projectId === projectId);
  }

  saveAssignment() {
    if (this.assignmentForm.invalid) {
      this.assignmentForm.markAllAsTouched();
      return;
    }

    const formValue = this.assignmentForm.getRawValue();
    const assignment:any = {
      empProjectId: 0,
      projectId: Number(formValue.projectId),
      empId: Number(formValue.empId),
      assignedDate: formValue.assignedDate,
      role: formValue.role,
      isActive: Boolean(formValue.isActive),
    };

    assignment.assignedDate = new Date(assignment.assignedDate).toISOString();
    delete assignment.empProjectId;
    delete assignment.isActive
    console.log(assignment)
    this.proService.createNewProjectEmployee<EmployeeProjectAssignment>(assignment)
    .subscribe({
      next: (response) => {
        this.projectEmployeeAssignments.set([...this.projectEmployeeAssignments(), response]);
        this.currentProjectEmp = this.filterAssignmentsByProject(this.project.projectId);
        this.closeAssignmentModal();
      },
      error: (error) => {
        console.error('Error saving assignment:', error);
        this.closeAssignmentModal();
      } 
    });
  }

  deleteAssignment(empProjectId: number) {
    this.projectEmployeeAssignments.set(
      this.projectEmployeeAssignments().filter((assignment) => assignment.empProjectId !== empProjectId)
    );
  }

  private today() {
    return new Date().toISOString().substring(0, 10);
  }

  ngOnDestroy() {
    this.document.body.style.overflow = this.previousBodyOverflow;
  }
}
