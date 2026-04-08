import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EshieldNextComponent } from './eshield-next.component';

describe('EshieldNextComponent', () => {
  let component: EshieldNextComponent;
  let fixture: ComponentFixture<EshieldNextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EshieldNextComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EshieldNextComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
