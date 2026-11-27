export interface IAuthUser {
    employeeId: number
    employeeName: string
    contactNo: string
    emailId: string
    deptId: number
    password: string
    gender: string
    role: string
    createdAt: string
}

export class EmpModel {
    deptId = 0;
    employeeId = 0;
    employeeName = '';
    contactNo = '';
    emailId = '';
    password = '';
    gender = '';
    role = '';
    createdAt = '';
}

export interface IParentList {
    departmentId: number
    departmentName: string
    departmentLogo: string
}

export interface IChildList {
    childDeptId: number
    parentDeptId: number
    departmentName: string
}

export interface IRole {
    roleId: number
    roleName: string
    value: string
}
