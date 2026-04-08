import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbrModalComponent } from './abr-modal.component';

describe('AbrModalComponent', () => {
  let component: AbrModalComponent;
  let fixture: ComponentFixture<AbrModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AbrModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbrModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
