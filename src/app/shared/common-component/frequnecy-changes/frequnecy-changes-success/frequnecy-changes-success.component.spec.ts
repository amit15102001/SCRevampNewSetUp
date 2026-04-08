import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrequnecyChangesSuccessComponent } from './frequnecy-changes-success.component';

describe('FrequnecyChangesSuccessComponent', () => {
  let component: FrequnecyChangesSuccessComponent;
  let fixture: ComponentFixture<FrequnecyChangesSuccessComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FrequnecyChangesSuccessComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FrequnecyChangesSuccessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
