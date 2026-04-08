import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnclaimedSharedDetailsComponent } from './unclaimed-shared-details.component';

describe('UnclaimedSharedDetailsComponent', () => {
  let component: UnclaimedSharedDetailsComponent;
  let fixture: ComponentFixture<UnclaimedSharedDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UnclaimedSharedDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnclaimedSharedDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
