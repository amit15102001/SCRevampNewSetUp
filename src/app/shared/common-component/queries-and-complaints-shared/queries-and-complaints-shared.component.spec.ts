import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QueriesAndComplaintsSharedComponent } from './queries-and-complaints-shared.component';

describe('QueriesAndComplaintsSharedComponent', () => {
  let component: QueriesAndComplaintsSharedComponent;
  let fixture: ComponentFixture<QueriesAndComplaintsSharedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QueriesAndComplaintsSharedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QueriesAndComplaintsSharedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
