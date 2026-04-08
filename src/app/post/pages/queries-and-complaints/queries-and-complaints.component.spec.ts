import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QueriesAndComplaintsComponent } from './queries-and-complaints.component';

describe('QueriesAndComplaintsComponent', () => {
  let component: QueriesAndComplaintsComponent;
  let fixture: ComponentFixture<QueriesAndComplaintsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QueriesAndComplaintsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QueriesAndComplaintsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
