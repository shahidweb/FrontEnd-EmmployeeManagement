import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { DepartService } from '../../services/depart-service';
import { Department } from './department';

describe('Department', () => {
  let component: Department;
  let fixture: ComponentFixture<Department>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Department],
      providers: [
        {
          provide: DepartService,
          useValue: {
            getParentDepartment: () => of([]),
            getChildDepartments: () => of([]),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Department);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
