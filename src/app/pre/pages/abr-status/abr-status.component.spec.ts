import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbrStatusComponent } from './abr-status.component';

describe('AbrStatusComponent', () => {
  let component: AbrStatusComponent;
  let fixture: ComponentFixture<AbrStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AbrStatusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbrStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
