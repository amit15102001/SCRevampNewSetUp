import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasePostComponent } from './base-post.component';

describe('BasePostComponent', () => {
  let component: BasePostComponent;
  let fixture: ComponentFixture<BasePostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BasePostComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasePostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
