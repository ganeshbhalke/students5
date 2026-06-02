import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentGanaDashboaredComponent } from './student-gana-dashboared.component';

describe('StudentGanaDashboaredComponent', () => {
  let component: StudentGanaDashboaredComponent;
  let fixture: ComponentFixture<StudentGanaDashboaredComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentGanaDashboaredComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentGanaDashboaredComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
