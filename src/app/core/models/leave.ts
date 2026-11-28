export interface IApiResponse<T> {
  message: string;
  success: boolean;
  data: T;
}

export interface ILeaveType {
  leaveTypeId: number;
  typeName: string;
}

export interface ILeaveTypePayload {
  typeName: string;
}

export interface IEarnedLeave {
  earnedLeaveId: number;
  employeeId: number;
  totalEarnedLeaves: number;
  totalSickEarnedLeaves: number;
  lastUpdatedDate: string;
  employeeName: string;
}

export interface IEarnedLeavePayload {
  employeeId: number;
  totalEarnedLeaves: number;
  totalSickEarnedLeaves: number;
  lastUpdatedDate: string;
}

export interface ILeaveRequest {
  leaveId: number;
  employeeId: number;
  leaveTypeId: number;
  startDate: string;
  endDate: string;
  status: string;
  reason: string;
  requestDate: string;
  employeeName: string;
  contactNo: string;
  typeName: string;
}

export interface ILeaveRequestPayload {
  leaveId?: number;
  employeeId: number;
  leaveTypeId: number;
  startDate: string;
  endDate: string;
  status: string;
  reason: string;
  requestDate: string;
}

export interface IHRLeaveDashboard {
  totalEmployee: number;
  totalLeaves: number;
  totalNewLeaves: number;
  totalApprovedLeaves: number;
  totalCanceledLeave: number;
}

export interface IEmployeeLeaveDashboard {
  earnedLeave: number;
  totalNewLeaves: number;
  totalApprovedLeaves: number;
  totalCanceledLeave: number;
}
