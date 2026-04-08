import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasePreComponent } from './base-pre.component';

describe('BasePreComponent', () => {
  let component: BasePreComponent;
  let fixture: ComponentFixture<BasePreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BasePreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasePreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
