import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoeNoteComponent } from './coe-note.component';

describe('CoeNoteComponent', () => {
  let component: CoeNoteComponent;
  let fixture: ComponentFixture<CoeNoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CoeNoteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoeNoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
