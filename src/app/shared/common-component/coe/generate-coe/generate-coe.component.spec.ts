import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenerateCoeComponent } from './generate-coe.component';

describe('GenerateCoeComponent', () => {
  let component: GenerateCoeComponent;
  let fixture: ComponentFixture<GenerateCoeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GenerateCoeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GenerateCoeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
