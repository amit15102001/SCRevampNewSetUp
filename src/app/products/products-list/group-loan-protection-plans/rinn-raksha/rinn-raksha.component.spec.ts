import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RinnRakshaComponent } from './rinn-raksha.component';

describe('RinnRakshaComponent', () => {
  let component: RinnRakshaComponent;
  let fixture: ComponentFixture<RinnRakshaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RinnRakshaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RinnRakshaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
