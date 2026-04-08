import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaralPensionComponent } from './saral-pension.component';

describe('SaralPensionComponent', () => {
  let component: SaralPensionComponent;
  let fixture: ComponentFixture<SaralPensionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SaralPensionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SaralPensionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
