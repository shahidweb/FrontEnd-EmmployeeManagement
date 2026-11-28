import { inject, Service } from '@angular/core';
import { GenericService } from '../core/services/generic-serivice';
import { EndPoint } from '../core/models/auth-constant';
import {
  IApiResponse,
  IEarnedLeave,
  IEarnedLeavePayload,
  IEmployeeLeaveDashboard,
  IHRLeaveDashboard,
  ILeaveRequest,
  ILeaveRequestPayload,
  ILeaveType,
  ILeaveTypePayload,
} from '../core/models/leave';

@Service()
export class LeaveService {
  private readonly genericService = inject(GenericService);

  getAdminLeaveDashboard() {
    return this.genericService.get_api<IApiResponse<IHRLeaveDashboard>>(EndPoint.ADMIN_DASHBOARD);
  }
  getHrLeaveDashboard() {
    return this.genericService.get_api<IApiResponse<IHRLeaveDashboard>>(EndPoint.HR_LEAVE_DASHBOARD);
  }

  getEmployeeLeaveDashboard() {
    return this.genericService.get_api<IApiResponse<IEmployeeLeaveDashboard>>(EndPoint.EMPLOYEE_LEAVE_DASHBOARD);
  }

  getLeaveTypes() {
    return this.genericService.get_api<IApiResponse<ILeaveType[]>>(EndPoint.LEAVE_TYPES);
  }

  addLeaveType(payload: ILeaveTypePayload) {
    return this.genericService.post_api<IApiResponse<unknown>, ILeaveTypePayload>(EndPoint.LEAVE_TYPES, payload);
  }

  getAllEarnedLeaves() {
    return this.genericService.get_api<IApiResponse<IEarnedLeave[]>>(EndPoint.EARNED_LEAVES);
  }

  getEarnedLeavesByEmployeeId(employeeId: number) {
    return this.genericService.get_api<IApiResponse<IEarnedLeave[] | null>>(
      `${EndPoint.EARNED_LEAVES}?id=${employeeId}`,
    );
  }

  addEarnedLeave(payload: IEarnedLeavePayload) {
    return this.genericService.post_api<IApiResponse<unknown>, IEarnedLeavePayload>(
      EndPoint.EARNED_LEAVES,
      payload,
    );
  }

  deleteEarnedLeave(earnedLeaveId: number) {
    return this.genericService.delete_api<IApiResponse<unknown>>(`${EndPoint.EARNED_LEAVES}/${earnedLeaveId}`);
  }

  getAllLeaveRequests() {
    return this.genericService.get_api<IApiResponse<ILeaveRequest[]>>(EndPoint.LEAVE_REQUESTS);
  }

  getLeaveRequestsByEmployeeId(employeeId: number) {
    return this.genericService.get_api<IApiResponse<ILeaveRequest[]>>(
      `${EndPoint.LEAVE_REQUESTS}?id=${employeeId}`,
    );
  }

  getLeaveRequestsByStatus(status: string) {
    return this.genericService.get_api<IApiResponse<ILeaveRequest[]>>(
      `${EndPoint.LEAVE_REQUESTS}}`,
    );
  }

  createLeaveRequest(payload: ILeaveRequestPayload) {
    return this.genericService.post_api<IApiResponse<unknown>, ILeaveRequestPayload>(
      EndPoint.LEAVE_REQUESTS,
      payload,
    );
  }

  changeLeaveStatus(leaveId: number, status: string) {
    return this.genericService.patch_api<IApiResponse<unknown>, any>(
      `${EndPoint.LEAVE_REQUESTS}/${leaveId}`, {status:status}
    );
  }

  deleteLeaveRequest(leaveId: number) {
    return this.genericService.delete_api<IApiResponse<unknown>>(`${EndPoint.LEAVE_REQUESTS}/${leaveId}`);
  }
}
