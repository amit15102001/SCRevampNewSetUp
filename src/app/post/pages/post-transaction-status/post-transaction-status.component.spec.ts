import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostTransactionStatusComponent } from './post-transaction-status.component';

describe('PostTransactionStatusComponent', () => {
  let component: PostTransactionStatusComponent;
  let fixture: ComponentFixture<PostTransactionStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PostTransactionStatusComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostTransactionStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
