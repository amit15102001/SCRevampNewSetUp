import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IntroductionScsComponent } from './introduction-scs.component';

describe('IntroductionScsComponent', () => {
  let component: IntroductionScsComponent;
  let fixture: ComponentFixture<IntroductionScsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IntroductionScsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IntroductionScsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
