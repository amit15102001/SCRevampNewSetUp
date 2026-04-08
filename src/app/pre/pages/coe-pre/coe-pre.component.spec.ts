import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoePreComponent } from './coe-pre.component';

describe('CoePreComponent', () => {
  let component: CoePreComponent;
  let fixture: ComponentFixture<CoePreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CoePreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoePreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
