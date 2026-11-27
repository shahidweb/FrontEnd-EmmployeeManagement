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

  getHrLeaveDashboard() {
    return this.genericService.get_api<IHRLeaveDashboard>(EndPoint.HR_LEAVE_DASHBOARD);
  }

  getEmployeeLeaveDashboard() {
    return this.genericService.get_api<IEmployeeLeaveDashboard>(EndPoint.EMPLOYEE_LEAVE_DASHBOARD);
  }

  getLeaveTypes() {
    return this.genericService.get_api<IApiResponse<ILeaveType[]>>(EndPoint.LEAVE_TYPES);
  }

  addLeaveType(payload: ILeaveTypePayload) {
    return this.genericService.post_api<IApiResponse<unknown>, ILeaveTypePayload>(
      EndPoint.CREATE_LEAVE_TYPE,
      payload,
    );
  }

  getAllEarnedLeaves() {
    return this.genericService.get_api<IApiResponse<IEarnedLeave[]>>(EndPoint.ALL_EARNED_LEAVES);
  }

  getEarnedLeavesByEmployeeId(employeeId: number) {
    return this.genericService.get_api<IApiResponse<IEarnedLeave[] | null>>(
      `${EndPoint.EARNED_LEAVES_BY_EMPLOYEE}?id=${employeeId}`,
    );
  }

  addEarnedLeave(payload: IEarnedLeavePayload) {
    return this.genericService.post_api<IApiResponse<unknown>, IEarnedLeavePayload>(
      EndPoint.CREATE_EARNED_LEAVE,
      payload,
    );
  }

  deleteEarnedLeave(earnedLeaveId: number) {
    return this.genericService.delete_api<IApiResponse<unknown>>(
      `${EndPoint.DELETE_EARNED_LEAVE}?earnedLeaveId=${earnedLeaveId}`,
    );
  }

  getAllLeaveRequests() {
    return this.genericService.get_api<IApiResponse<ILeaveRequest[]>>(EndPoint.ALL_LEAVE_REQUESTS);
  }

  getLeaveRequestsByEmployeeId(employeeId: number) {
    return this.genericService.get_api<IApiResponse<ILeaveRequest[]>>(
      `${EndPoint.LEAVE_REQUESTS_BY_EMPLOYEE}?id=${employeeId}`,
    );
  }

  getLeaveRequestsByStatus(status: string) {
    return this.genericService.get_api<IApiResponse<ILeaveRequest[]>>(
      `${EndPoint.LEAVE_REQUESTS_BY_STATUS}?status=${encodeURIComponent(status)}`,
    );
  }

  createLeaveRequest(payload: ILeaveRequestPayload) {
    return this.genericService.post_api<IApiResponse<unknown>, ILeaveRequestPayload>(
      EndPoint.CREATE_LEAVE_REQUEST,
      payload,
    );
  }

  changeLeaveStatus(leaveId: number, status: string) {
    return this.genericService.get_api<IApiResponse<unknown>>(
      `${EndPoint.CHANGE_LEAVE_STATUS}?leaveId=${leaveId}&status=${encodeURIComponent(status)}`,
    );
  }

  deleteLeaveRequest(leaveId: number) {
    return this.genericService.delete_api<IApiResponse<unknown>>(
      `${EndPoint.DELETE_LEAVE_REQUEST}?leaveId=${leaveId}`,
    );
  }
}
