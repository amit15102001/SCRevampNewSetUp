import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaralSwadhanSupremeComponent } from './saral-swadhan-supreme.component';

describe('SaralSwadhanSupremeComponent', () => {
  let component: SaralSwadhanSupremeComponent;
  let fixture: ComponentFixture<SaralSwadhanSupremeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SaralSwadhanSupremeComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SaralSwadhanSupremeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
