import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartFutureChoiceComponent } from './smart-future-choice.component';

describe('SmartFutureChoiceComponent', () => {
  let component: SmartFutureChoiceComponent;
  let fixture: ComponentFixture<SmartFutureChoiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmartFutureChoiceComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SmartFutureChoiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
