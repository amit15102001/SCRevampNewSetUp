import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RinnrakshaRegionalCisComponent } from './rinnraksha-regional-cis.component';

describe('RinnrakshaRegionalCisComponent', () => {
  let component: RinnrakshaRegionalCisComponent;
  let fixture: ComponentFixture<RinnrakshaRegionalCisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RinnrakshaRegionalCisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RinnrakshaRegionalCisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
