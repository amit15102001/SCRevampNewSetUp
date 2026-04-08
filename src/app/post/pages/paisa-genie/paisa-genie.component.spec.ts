import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaisaGenieComponent } from './paisa-genie.component';

describe('PaisaGenieComponent', () => {
  let component: PaisaGenieComponent;
  let fixture: ComponentFixture<PaisaGenieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PaisaGenieComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaisaGenieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
