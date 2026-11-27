import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthGlobalConst } from '../../core/models/auth-constant';
import { IAuthUser, EmpModel } from '../../core/models/auth-user';
import {
  IApiResponse,
  IEarnedLeave,
  IEmployeeLeaveDashboard,
  IHRLeaveDashboard,
  ILeaveRequest,
  ILeaveType,
} from '../../core/models/leave';
import { EmpService } from '../../services/emp-service';
import { LeaveService } from '../../services/leave-service';

type LeaveSection = 'types' | 'earned' | 'requests';
type RequestFilter = 'All' | string;

@Component({
  imports: [DatePipe, FormsModule],
  selector: 'app-leave-management',
  styleUrl: './leave-management.css',
  templateUrl: './leave-management.html',
})
export class LeaveManagement {
  private readonly leaveService = inject(LeaveService);
  private readonly employeeService = inject(EmpService);
  private readonly currentUser = this.readCurrentUser();

  readonly currentUserName = this.currentUser?.employeeName ?? 'Signed-in employee';
  readonly isAdmin = (this.currentUser?.role ?? '').toLowerCase().includes('admin');
  readonly employeeId = this.currentUser?.employeeId ?? 0;
  readonly selectedSection = signal<LeaveSection>('types');
  readonly requestFilter = signal<RequestFilter>('All');
  readonly showLeaveTypeForm = signal(false);
  readonly showEarnedLeaveForm = signal(false);
  readonly showRequestForm = signal(false);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');

  readonly leaveTypes = signal<ILeaveType[]>([]);
  readonly earnedLeaves = signal<IEarnedLeave[]>([]);
  readonly leaveRequests = signal<ILeaveRequest[]>([]);
  readonly employees = signal<EmpModel[]>([]);
  readonly hrDashboard = signal<IHRLeaveDashboard | null>(null);
  readonly employeeDashboard = signal<IEmployeeLeaveDashboard | null>(null);

  leaveTypeForm = { typeName: '' };
  earnedLeaveForm = { employeeId: 0, totalEarnedLeaves: 0, totalSickEarnedLeaves: 0 };
  leaveRequestForm = { leaveTypeId: 0, startDate: '', endDate: '', reason: '' };

  constructor() {
    this.loadDashboard();
    this.loadLeaveTypes();
    this.loadEarnedLeaves();
    this.loadLeaveRequests();
    if (this.isAdmin) {
      this.loadEmployees();
    }
  }

  selectSection(section: LeaveSection) {
    this.selectedSection.set(section);
    this.showLeaveTypeForm.set(false);
    this.showEarnedLeaveForm.set(false);
    this.showRequestForm.set(false);
    this.errorMessage.set('');
    this.successMessage.set('');
  }

  setRequestFilter(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.requestFilter.set(value);
    this.loadLeaveRequests();
  }

  loadDashboard() {
    if (this.isAdmin) {
      this.leaveService.getHrLeaveDashboard().subscribe({
        next: (data) => this.hrDashboard.set(data),
        error: (error: unknown) => this.showError(error),
      });
      return;
    }

    this.leaveService.getEmployeeLeaveDashboard().subscribe({
      next: (data) => this.employeeDashboard.set(data),
      error: (error: unknown) => this.showError(error),
    });
  }

  loadLeaveTypes() {
    this.loading.set(true);
    this.leaveService.getLeaveTypes().subscribe({
      next: (response) => {
        const data = this.readApiData(response, 'Unable to load leave types.');
        if (data) {
          this.leaveTypes.set(data);
        }
        this.loading.set(false);
      },
      error: (error: unknown) => {
        this.loading.set(false);
        this.showError(error);
      },
    });
  }

  loadEarnedLeaves() {
    const request = this.isAdmin
      ? this.leaveService.getAllEarnedLeaves()
      : this.leaveService.getEarnedLeavesByEmployeeId(this.employeeId);

    this.loading.set(true);
    request.subscribe({
      next: (response) => {
        if (!response.result && response.data === null && !response.message) {
          this.earnedLeaves.set([]);
          this.loading.set(false);
          return;
        }
        const data = this.readApiData(response, 'Unable to load earned leave balances.');
        if (data) {
          this.earnedLeaves.set(data ?? []);
        }
        this.loading.set(false);
      },
      error: (error: unknown) => {
        this.loading.set(false);
        this.showError(error);
      },
    });
  }

  loadLeaveRequests() {
    const filter = this.requestFilter();
    const request = filter === 'All'
      ? (this.isAdmin
        ? this.leaveService.getAllLeaveRequests()
        : this.leaveService.getLeaveRequestsByEmployeeId(this.employeeId))
      : this.leaveService.getLeaveRequestsByStatus(filter);

    this.loading.set(true);
    request.subscribe({
      next: (response) => {
        const data = this.readApiData(response, 'Unable to load leave requests.');
        if (data) {
          this.leaveRequests.set(
            this.isAdmin || filter === 'All'
              ? data
              : data.filter((leave) => leave.employeeId === this.employeeId),
          );
        }
        this.loading.set(false);
      },
      error: (error: unknown) => {
        this.loading.set(false);
        this.showError(error);
      },
    });
  }

  loadEmployees() {
    this.employeeService.getAllEmployees<EmpModel[]>().subscribe({
      next: (employees) => {
        if (Array.isArray(employees)) {
          this.employees.set(employees);
        } else {
          this.showError('The employee list response was not an array.');
        }
      },
      error: (error: unknown) => this.showError(error),
    });
  }

  addLeaveType() {
    const typeName = this.leaveTypeForm.typeName.trim();
    if (!typeName) {
      return;
    }

    this.runMutation(
      this.leaveService.addLeaveType({ leaveTypeId: 0, typeName }),
      'Leave type added.',
      () => {
        this.leaveTypeForm = { typeName: '' };
        this.showLeaveTypeForm.set(false);
        this.loadLeaveTypes();
      },
    );
  }

  addEarnedLeave() {
    const { employeeId, totalEarnedLeaves, totalSickEarnedLeaves } = this.earnedLeaveForm;
    if (!employeeId || totalEarnedLeaves < 0 || totalSickEarnedLeaves < 0) {
      return;
    }

    this.runMutation(
      this.leaveService.addEarnedLeave({
        earnedLeaveId: 0,
        employeeId,
        totalEarnedLeaves,
        totalSickEarnedLeaves,
        lastUpdatedDate: new Date().toISOString(),
      }),
      'Earned leave balance saved.',
      () => {
        this.earnedLeaveForm = { employeeId: 0, totalEarnedLeaves: 0, totalSickEarnedLeaves: 0 };
        this.showEarnedLeaveForm.set(false);
        this.loadEarnedLeaves();
      },
    );
  }

  createLeaveRequest() {
    const { leaveTypeId, startDate, endDate, reason } = this.leaveRequestForm;
    if (!this.employeeId || !leaveTypeId || !startDate || !endDate || endDate < startDate) {
      this.errorMessage.set('Choose a leave type and valid start and end dates.');
      return;
    }

    const start = new Date(`${startDate}T00:00:00`).toISOString();
    const end = new Date(`${endDate}T00:00:00`).toISOString();
    this.runMutation(
      this.leaveService.createLeaveRequest({
        leaveId: 0,
        employeeId: this.employeeId,
        leaveTypeId,
        startDate: start,
        endDate: end,
        status: 'Approved',
        reason: reason.trim(),
        requestDate: new Date().toISOString(),
      }),
      'Leave request submitted.',
      () => {
        this.leaveRequestForm = { leaveTypeId: 0, startDate: '', endDate: '', reason: '' };
        this.showRequestForm.set(false);
        this.loadLeaveRequests();
        this.loadDashboard();
      },
    );
  }

  changeLeaveStatus(leaveId: number, status: string) {
    this.runMutation(
      this.leaveService.changeLeaveStatus(leaveId, status),
      `Request ${status.toLowerCase()}.`,
      () => {
        this.loadLeaveRequests();
        this.loadDashboard();
      },
    );
  }

  deleteEarnedLeave(earnedLeaveId: number) {
    if (!window.confirm('Delete this earned leave record?')) {
      return;
    }
    this.runMutation(
      this.leaveService.deleteEarnedLeave(earnedLeaveId),
      'Earned leave record deleted.',
      () => this.loadEarnedLeaves(),
    );
  }

  deleteLeaveRequest(leaveId: number) {
    if (!window.confirm('Delete this leave request?')) {
      return;
    }
    this.runMutation(
      this.leaveService.deleteLeaveRequest(leaveId),
      'Leave request deleted.',
      () => {
        this.loadLeaveRequests();
        this.loadDashboard();
      },
    );
  }

  formatInitials(name: string) {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join('');
  }

  private readCurrentUser(): IAuthUser | null {
    if (typeof localStorage === 'undefined') {
      return null;
    }
    const storedUser = localStorage.getItem(AuthGlobalConst.LOGIN_KEY);
    return storedUser ? JSON.parse(storedUser) as IAuthUser : null;
  }

  private readApiData<T>(response: IApiResponse<T>, fallbackMessage: string): T | null {
    if (!response.result) {
      this.errorMessage.set(response.message || fallbackMessage);
      return null;
    }
    return response.data;
  }

  private runMutation(
    request: ReturnType<LeaveService['addLeaveType']>,
    successMessage: string,
    onSuccess: () => void,
  ) {
    this.saving.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');
    request.subscribe({
      next: (response) => {
        this.saving.set(false);
        if (!response.result) {
          this.errorMessage.set(response.message || 'The operation could not be completed.');
          return;
        }
        this.successMessage.set(successMessage);
        onSuccess();
      },
      error: (error: unknown) => {
        this.saving.set(false);
        this.showError(error);
      },
    });
  }

  private showError(error: unknown) {
    const message = error instanceof HttpErrorResponse
      ? error.message
      : error instanceof Error
        ? error.message
        : String(error);
    this.errorMessage.set(message || 'An unexpected error occurred.');
  }
}
