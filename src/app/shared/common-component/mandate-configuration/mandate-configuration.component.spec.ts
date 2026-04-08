import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MandateConfigurationComponent } from './mandate-configuration.component';

describe('MandateConfigurationComponent', () => {
  let component: MandateConfigurationComponent;
  let fixture: ComponentFixture<MandateConfigurationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MandateConfigurationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MandateConfigurationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
