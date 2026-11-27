export interface IProject {
  projectId: number;
  projectName: string;
  clientName: string;
  startDate: string;
  leadByEmpId: number;
  contactPerson: string;
  contactNo: string;
  emailId: string;
  status?:string;
}

export interface ILeaveDashboard {
  earnedLeave: number
  totalNewLeaves: number
  totalApprovedLeaves: number
  totalCanceledLeave: number
}
