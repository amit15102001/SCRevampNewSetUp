import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedAcknowledgementComponent } from './shared-acknowledgement.component';

describe('SharedAcknowledgementComponent', () => {
  let component: SharedAcknowledgementComponent;
  let fixture: ComponentFixture<SharedAcknowledgementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SharedAcknowledgementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SharedAcknowledgementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
