import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NpsCornerComponent } from './nps-corner.component';

describe('NpsCornerComponent', () => {
  let component: NpsCornerComponent;
  let fixture: ComponentFixture<NpsCornerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NpsCornerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NpsCornerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
