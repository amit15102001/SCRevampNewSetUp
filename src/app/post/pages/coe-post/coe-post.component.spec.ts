import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoePostComponent } from './coe-post.component';

describe('CoePostComponent', () => {
  let component: CoePostComponent;
  let fixture: ComponentFixture<CoePostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CoePostComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoePostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
