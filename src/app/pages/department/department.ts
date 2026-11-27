import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import {
  ChildDepartmentPayload,
  DepartmentEntry,
  DepartmentForm,
  IChildDepartment,
  IParentDepartment,
  ParentDepartmentPayload,
} from '../../core/models/department';
import { DepartService } from '../../services/depart-service';

@Component({
  imports: [FormsModule],
  selector: 'app-department',
  templateUrl: './department.html',
})
export class Department {
  activeTab: 'parents' | 'children' | 'hierarchy' = 'parents';
  searchTerm = '';
  showDepartmentDialog = false;
  editingDepartmentId: number | null = null;
  departmentKind: 'parent' | 'child' = 'parent';
  notice = '';
  isSaving = false;

  departService = inject(DepartService);
  parentDepartmentsData = signal<IParentDepartment[]>([]);
  childDepartmentsData = signal<IChildDepartment[]>([]);
  departmentForm: DepartmentForm = this.emptyForm();

  constructor() {
    this.getParentDepartment();
  }

  get parentDepartments(): DepartmentEntry[] {
    return this.parentDepartmentsData().map((department) => ({
      id: department.departmentId,
      name: department.departmentName,
      parentId: null,
      reference: department.departmentLogo,
      kind: 'parent',
    }));
  }

  get childDepartments(): DepartmentEntry[] {
    return this.childDepartmentsData().map((department) => ({
      id: department.childDeptId,
      name: department.departmentName,
      parentId: department.parentDeptId,
      reference: String(department.childDeptId),
      kind: 'child',
    }));
  }

  get totalDepartments(): number {
    return this.parentDepartmentsData().length + this.childDepartmentsData().length;
  }

  get visibleDepartments(): DepartmentEntry[] {
    const list = this.activeTab === 'parents' ? this.parentDepartments : this.childDepartments;
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) return list;
    return list.filter((department) =>
      `${department.name} ${department.reference} ${this.parentName(department)}`
        .toLowerCase()
        .includes(term),
    );
  }

  getDepartment(): void {
    this.getParentDepartment();
  }

  getParentDepartment(): void {
    this.departService.getParentDepartment().subscribe({
      next: (departments) => {
        this.parentDepartmentsData.set(departments);
        if (!departments.length) {
          this.childDepartmentsData.set([]);
          return;
        }

        forkJoin(departments.map((department) => this.departService.getChildDepartments(department.departmentId)))
          .subscribe({
            next: (childrenByParent) => this.childDepartmentsData.set(childrenByParent.flat()),
            error: (error) => {
              console.error('Error fetching child departments:', error);
              this.notice = 'Unable to load child departments.';
            },
          });
      },
      error: (error) => {
        console.error('Error fetching parent departments:', error);
        this.notice = 'Unable to load parent departments.';
      },
    });
  }

  setTab(tab: 'parents' | 'children' | 'hierarchy'): void {
    this.activeTab = tab;
    this.searchTerm = '';
    this.notice = '';
  }

  parentName(department: DepartmentEntry): string {
    if (department.parentId === null) return '—';
    return this.parentDepartmentsData().find((item) => item.departmentId === department.parentId)?.departmentName ?? '—';
  }

  childrenOf(parentId: number): DepartmentEntry[] {
    return this.childDepartments.filter((department) => department.parentId === parentId);
  }

  openCreateDialog(): void {
    this.editingDepartmentId = null;
    this.departmentKind = this.activeTab === 'children' ? 'child' : 'parent';
    this.departmentForm = this.emptyForm();
    if (this.departmentKind === 'child' && this.parentDepartmentsData().length) {
      this.departmentForm.parentDeptId = this.parentDepartmentsData()[0].departmentId;
    }
    this.showDepartmentDialog = true;
    this.notice = '';
  }

  openEditDialog(department: DepartmentEntry): void {
    this.departmentKind = department.kind;
    this.editingDepartmentId = department.id;
    if (department.kind === 'parent') {
      const parent = this.parentDepartmentsData().find((item) => item.departmentId === department.id);
      if (!parent) return;
      this.departmentForm = {
        departmentName: parent.departmentName,
        departmentLogo: parent.departmentLogo,
        parentDeptId: null,
      };
    } else {
      const child = this.childDepartmentsData().find((item) => item.childDeptId === department.id);
      if (!child) return;
      this.departmentForm = {
        departmentName: child.departmentName,
        departmentLogo: '',
        parentDeptId: child.parentDeptId,
      };
    }
    this.showDepartmentDialog = true;
    this.notice = '';
  }

  deleteDepartment(department: DepartmentEntry): void {
    const confirmed = window.confirm(`Delete "${department.name}"?`);
    if (!confirmed) return;

    if (department.kind === 'parent') {
      const payload: ParentDepartmentPayload = {
        departmentId: department.id,
        departmentName: department.name,
        departmentLogo: department.reference,
      };
      this.departService.deleteParentDepartment(payload.departmentId ?? 0).subscribe({
        next: () => this.refreshAfterMutation('Department deleted.'),
        error: (error) => this.handleMutationError('deleting department', error),
      });
      return;
    }

    const payload: ChildDepartmentPayload = {
      childDeptId: department.id,
      parentDeptId: department.parentId ?? 0,
      departmentName: department.name,
    };
    this.departService.deleteChildDepartment(payload.childDeptId ?? 0).subscribe({
      next: () => this.refreshAfterMutation('Child department deleted.'),
      error: (error) => this.handleMutationError('deleting child department', error),
    });
  }

  saveDepartment(): void {
    const departmentName = this.departmentForm.departmentName.trim();
    if (!departmentName) {
      this.notice = 'Enter a department name to continue.';
      return;
    }
    if (this.departmentKind === 'child' && !this.departmentForm.parentDeptId) {
      this.notice = 'Select a parent department to continue.';
      return;
    }

    this.isSaving = true;
    if (this.departmentKind === 'parent') {
      const payload: ParentDepartmentPayload = {
        departmentId: this.editingDepartmentId ?? 0,
        departmentName,
        departmentLogo: this.departmentForm.departmentLogo.trim(),
      };
      delete payload.departmentId
      const request = this.editingDepartmentId === null
        ? this.departService.createParentDepartment(payload)
        : this.departService.updateParentDepartment(payload, this.editingDepartmentId);
      request.subscribe({
        next: () => this.refreshAfterMutation(this.editingDepartmentId === null ? 'Department added.' : 'Department updated.'),
        error: (error) => this.handleMutationError('saving department', error),
      });
      return;
    }

    const payload: ChildDepartmentPayload = {
      childDeptId: this.editingDepartmentId ?? 0,
      parentDeptId: this.departmentForm.parentDeptId!,
      departmentName,
    };
    const childDeptId = this.editingDepartmentId ?? 0
    delete payload.childDeptId
    const request = this.editingDepartmentId === null
      ? this.departService.createChildDepartment(payload)
      : this.departService.updateChildDepartment(payload, this.editingDepartmentId);
    request.subscribe({
      next: () => this.refreshAfterMutation(this.editingDepartmentId === null ? 'Child department added.' : 'Child department updated.'),
      error: (error) => this.handleMutationError('saving child department', error),
    });
  }

  dismissNotice(): void {
    this.notice = '';
  }

  private refreshAfterMutation(message: string): void {
    this.isSaving = false;
    this.showDepartmentDialog = false;
    this.editingDepartmentId = null;
    this.notice = message;
    this.getParentDepartment();
  }

  private handleMutationError(action: string, error: unknown): void {
    console.error(`Error ${action}:`, error);
    this.isSaving = false;
    this.notice = `Unable to complete ${action}.`;
  }

  private emptyForm(): DepartmentForm {
    return { departmentName: '', departmentLogo: '', parentDeptId: null };
  }
}
