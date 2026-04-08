import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MandateTypesComponent } from './mandate-types.component';

describe('MandateTypesComponent', () => {
  let component: MandateTypesComponent;
  let fixture: ComponentFixture<MandateTypesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MandateTypesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MandateTypesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
