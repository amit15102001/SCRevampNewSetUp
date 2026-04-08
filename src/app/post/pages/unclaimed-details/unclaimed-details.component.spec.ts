import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnclaimedDetailsComponent } from './unclaimed-details.component';

describe('UnclaimedDetailsComponent', () => {
  let component: UnclaimedDetailsComponent;
  let fixture: ComponentFixture<UnclaimedDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UnclaimedDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnclaimedDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
