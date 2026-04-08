import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShubhNiveshComponent } from './shubh-nivesh.component';

describe('ShubhNiveshComponent', () => {
  let component: ShubhNiveshComponent;
  let fixture: ComponentFixture<ShubhNiveshComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShubhNiveshComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShubhNiveshComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
