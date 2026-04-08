import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewRinRakshaComponent } from './new-rin-raksha.component';

describe('NewRinRakshaComponent', () => {
  let component: NewRinRakshaComponent;
  let fixture: ComponentFixture<NewRinRakshaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewRinRakshaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewRinRakshaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
