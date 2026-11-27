
export const AuthGlobalConst = {
    LOGIN_KEY: 'current-user',
    AUTHORIZATION: 'token'
}

export const EndPoint ={
    LOGIN:"auth/login",
    DASHBOARD: "dashboards",
    
    PARENT_DEPARTMENT:"GetParentDepartment",
    CHILD_DEPARTMENT_BY_PARENTID: "GetChildDepartmentByParentId",
    CREATE_PARENT_DEPARTMENT: "AddNewDepartment",
    UPDATE_PARENT_DEPARTMENT: "UpdateDepartment",
    DELETE_PARENT_DEPARTMENT: "DeleteDepartment",
    CREATE_CHILD_DEPARTMENT: "AddNewChildDepartment",
    UPDATE_CHILD_DEPARTMENT: "UpdateChildDepartment",
    DELETE_CHILD_DEPARTMENT: "DeleteChildDepartment",
    
    EMPLOYEE:"GetEmployee",
    ALL_EMPLOYEES:"GetAllEmployees",
    CREATE_EMPLOYEE: "CreateEmployee",
    UPDATE_EMPLOYEE: "UpdateEmployee",
    DELETE_EMPLOYEE: "DeleteEmployee",

    ALL_PROJECT:"GetAllProjects",
    CREATE_PROJECT:"CreateProject",
    UPDATE_PROJECT:"UpdateProject",
    DELETE_PROJECT:"DeleteProject",
    CREATE_PROJECT_EMPLOYEE:"CreateProjectEmployee",
    ALL_PROJECT_EMPLOYEES:"GetAllProjectEmployees",
    
    HR_LEAVE_DASHBOARD: "GetHRDashboard",
    EMPLOYEE_LEAVE_DASHBOARD: "GetEmpployeeLeaveDashboard",
    LEAVE_TYPES: "GetLeaveTypes",
    CREATE_LEAVE_TYPE: "AddNewLeaveType",
    ALL_EARNED_LEAVES: "GetAllEarnedLeaves",
    EARNED_LEAVES_BY_EMPLOYEE: "GetEarnedLeavesByEmpId",
    CREATE_EARNED_LEAVE: "AddNewEarnedLeave",
    DELETE_EARNED_LEAVE: "DeleteEarnedLeave",
    ALL_LEAVE_REQUESTS: "GetAllLeaveRequest",
    LEAVE_REQUESTS_BY_EMPLOYEE: "GetAllLeaveRequestByEmpId",
    LEAVE_REQUESTS_BY_STATUS: "GetLeavesByStatus",
    CREATE_LEAVE_REQUEST: "CreateNewLeaveRequest",
    CHANGE_LEAVE_STATUS: "ChangeLeaveStatus",
    DELETE_LEAVE_REQUEST: "DeleteLeaveRequestId"

}

