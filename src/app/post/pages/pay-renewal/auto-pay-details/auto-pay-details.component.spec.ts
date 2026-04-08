import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutoPayDetailsComponent } from './auto-pay-details.component';

describe('AutoPayDetailsComponent', () => {
  let component: AutoPayDetailsComponent;
  let fixture: ComponentFixture<AutoPayDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AutoPayDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AutoPayDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
