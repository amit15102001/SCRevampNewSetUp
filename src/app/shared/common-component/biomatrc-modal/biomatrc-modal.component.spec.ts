import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BiomatrcModalComponent } from './biomatrc-modal.component';

describe('BiomatrcModalComponent', () => {
  let component: BiomatrcModalComponent;
  let fixture: ComponentFixture<BiomatrcModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BiomatrcModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BiomatrcModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
