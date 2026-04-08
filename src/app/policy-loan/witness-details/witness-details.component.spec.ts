import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WitnessDetailsComponent } from './witness-details.component';

describe('WitnessDetailsComponent', () => {
  let component: WitnessDetailsComponent;
  let fixture: ComponentFixture<WitnessDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WitnessDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WitnessDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
