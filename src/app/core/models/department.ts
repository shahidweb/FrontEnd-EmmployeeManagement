export interface IParentDepartment {
  departmentId: number;
  departmentName: string;
  departmentLogo: string;
}

export interface IChildDepartment {
  childDeptId: number;
  parentDeptId: number;
  departmentName: string;
}

export interface ParentDepartmentPayload {
  departmentId?: number;
  departmentName: string;
  departmentLogo: string;
}

export interface ChildDepartmentPayload {
  childDeptId?: number;
  parentDeptId: number;
  departmentName: string;
}

export interface DepartmentEntry {
  id: number;
  name: string;
  parentId: number | null;
  reference: string;
  kind: 'parent' | 'child';
}

export interface DepartmentForm {
  departmentName: string;
  departmentLogo: string;
  parentDeptId: number | null;
}
