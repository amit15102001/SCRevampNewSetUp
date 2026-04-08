import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceTrackerComponent } from './service-tracker.component';

describe('ServiceTrackerComponent', () => {
  let component: ServiceTrackerComponent;
  let fixture: ComponentFixture<ServiceTrackerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ServiceTrackerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceTrackerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
