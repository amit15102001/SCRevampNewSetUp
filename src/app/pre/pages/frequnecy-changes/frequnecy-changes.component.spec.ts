import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrequnecyChangesComponent } from './frequnecy-changes.component';

describe('FrequnecyChangesComponent', () => {
  let component: FrequnecyChangesComponent;
  let fixture: ComponentFixture<FrequnecyChangesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FrequnecyChangesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FrequnecyChangesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
