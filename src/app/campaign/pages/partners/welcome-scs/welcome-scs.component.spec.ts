import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WelcomeScsComponent } from './welcome-scs.component';

describe('WelcomeScsComponent', () => {
  let component: WelcomeScsComponent;
  let fixture: ComponentFixture<WelcomeScsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WelcomeScsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WelcomeScsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
