import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { LeaveManagement } from './leave-management';
import { LeaveService } from '../../services/leave-service';
import { EmpService } from '../../services/emp-service';

describe('LeaveManagement', () => {
  let component: LeaveManagement;
  let fixture: ComponentFixture<LeaveManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeaveManagement],
      providers: [
        {
          provide: LeaveService,
          useValue: {
            getEmployeeLeaveDashboard: () => of({
              earnedLeave: 0,
              totalNewLeaves: 0,
              totalApprovedLeaves: 0,
              totalCanceledLeave: 0,
            }),
            getHrLeaveDashboard: () => of({
              totalEmployee: 0,
              totalLeaves: 0,
              totalNewLeaves: 0,
              totalApprovedLeaves: 0,
              totalCanceledLeave: 0,
            }),
            getLeaveTypes: () => of({ result: true, message: '', data: [] }),
            getAllEarnedLeaves: () => of({ result: true, message: '', data: [] }),
            getEarnedLeavesByEmployeeId: () => of({ result: true, message: '', data: [] }),
            getAllLeaveRequests: () => of({ result: true, message: '', data: [] }),
            getLeaveRequestsByEmployeeId: () => of({ result: true, message: '', data: [] }),
            getLeaveRequestsByStatus: () => of({ result: true, message: '', data: [] }),
          },
        },
        {
          provide: EmpService,
          useValue: {
            getAllEmployees: () => of([]),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LeaveManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('switches between the three leave sections', () => {
    component.selectSection('earned');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[aria-label="Earned leave balances"]')).not.toBeNull();

    component.selectSection('requests');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[aria-label="Leave requests"]')).not.toBeNull();
  });

  it('loads API-backed empty states instead of sample rows', () => {
    expect(component.leaveTypes()).toEqual([]);
    expect(component.earnedLeaves()).toEqual([]);
    expect(component.leaveRequests()).toEqual([]);
  });
});
