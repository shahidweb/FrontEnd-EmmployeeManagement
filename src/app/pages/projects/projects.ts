import { Component, inject, signal } from '@angular/core';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IProject } from '../../core/models/project';
import { ProjService } from '../../services/proj-service';
import { EmpService } from '../../services/emp-service';
import { EmpModel } from '../../core/models/auth-user';
import { ProjectAssignment } from '../project-assignment/project-assignment';


@Component({
  imports: [DatePipe, ReactiveFormsModule, TitleCasePipe, ProjectAssignment],
  selector: 'app-projects',
  styleUrl: './projects.css',
  templateUrl: './projects.html',
})
export class Projects {

  projectForm: FormGroup = new FormGroup({});
  showForm = false;
  editingProjectId: number | null = null;

  projects = signal<IProject[]>([]);
  empList = signal<EmpModel[]>([]);
  

  projectService = inject(ProjService);
  empService = inject(EmpService);


  constructor() {
    this.initializeForm();
    this.getAllProjects();
    this.getEmpList();
  }

  getEmpList(){
    this.empService.getAllEmployees<EmpModel[]>().subscribe({
      next: (data) => {
        this.empList.set(data);
      },
      error: (error) => {
        console.error('Error fetching employees:', error);
      },
    }); 
  }

  initializeForm() {
    this.projectForm = new FormGroup({
      projectId: new FormControl(0),
      projectName: new FormControl('', Validators.required),
      clientName: new FormControl('', Validators.required),
      startDate: new FormControl('', Validators.required),
      leadByEmpId: new FormControl(0),
      contactPerson: new FormControl('', Validators.required),
      contactNo: new FormControl(''),
      emailId: new FormControl('', Validators.email),
      status: new FormControl<'Active' | 'Planning' | 'Completed'>('Planning'),
    });
  }

  getAllProjects() {
    this.projectService.getAllProjects<IProject[]>().subscribe({
      next: (res) => {
        this.projects.set(res.data);
      },
      error: (error) => {
        console.error('Error fetching projects:', error);
      },
    });
  }

  openCreateForm() {
    this.editingProjectId = null;
    this.projectForm.reset({ projectId: 0, leadByEmpId: 0, status: 'Planning' });
    this.showForm = true;
  }

  editProject(project: IProject) {
    this.editingProjectId = project.projectId;
    this.projectForm.patchValue(project);
    this.projectForm.get('startDate')?.setValue(new Date(project.startDate).toISOString().substring(0, 10));
    this.showForm = true;
  }

  deleteProject(projectId: number) {
    this.projectService.deleteProject(projectId).subscribe({
      next: () => {
        this.projects.set(this.projects().filter((project) => project.projectId !== projectId));
        if (this.editingProjectId === projectId) {
          this.cancelForm();
        }
      },
      error: (error) => {
        console.error('Error deleting project:', error);
      },
    });
  }

  cancelForm() {
    this.showForm = false;
    this.editingProjectId = null;
    this.projectForm.reset({ projectId: 0, leadByEmpId: 0, status: 'Planning' });
  }

  saveProject() {
    if (this.projectForm.invalid) {
      this.projectForm.markAllAsTouched();
      return;
    }

    const formValue:any = this.projectForm.getRawValue() as IProject;
    formValue.startDate = new Date(formValue.startDate).toISOString();
    let currentId = this.editingProjectId; // for clarity, store the current editing project ID in a variable
    delete formValue.projectId;
    delete formValue.status;
    formValue.leadByEmpId = +formValue.leadByEmpId;

    if (currentId !== null) {
      this.projectService.updateProject(currentId, formValue).subscribe({
        next: () => {
          this.projects.set(this.projects().map((project) =>
            project.projectId == currentId ? formValue : project
          ));
          currentId = null;
        },
        error: (error) => {
          console.error('Error updating project:', error);
        },
      });
    } else {
      this.projectService.createNewProject(formValue).subscribe({
        next: (newProject) => {
          this.projects.set([newProject, ...this.projects()]);
        },
        error: (error) => {
          console.error('Error creating project:', error);
        },
      });
    }
    this.cancelForm();
  }
}
