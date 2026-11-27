import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { LeaveService } from './leave-service';
import { environment } from '../../environments/environment';

describe('LeaveService', () => {
  let service: LeaveService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(LeaveService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('posts a new leave type using the API payload shape', () => {
    const payload = { leaveTypeId: 0, typeName: 'Annual leave' };
    service.addLeaveType(payload).subscribe();

    const request = httpTesting.expectOne(`${environment.API_URL}AddNewLeaveType`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(payload);
    request.flush({ message: '', result: true, data: null });
  });

  it('deletes earned leave using the earnedLeaveId query parameter', () => {
    service.deleteEarnedLeave(42).subscribe();

    const request = httpTesting.expectOne(`${environment.API_URL}DeleteEarnedLeave?earnedLeaveId=42`);
    expect(request.request.method).toBe('DELETE');
    request.flush({ message: '', result: true, data: null });
  });

  it('changes request status with the documented query parameters', () => {
    service.changeLeaveStatus(15, 'Approved').subscribe();

    const request = httpTesting.expectOne(`${environment.API_URL}ChangeLeaveStatus?leaveId=15&status=Approved`);
    expect(request.request.method).toBe('GET');
    request.flush({ message: '', result: true, data: null });
  });
});
