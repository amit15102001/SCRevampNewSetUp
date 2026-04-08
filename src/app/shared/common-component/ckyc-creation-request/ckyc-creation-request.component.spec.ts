import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CkycCreationRequestComponent } from './ckyc-creation-request.component';

describe('CkycCreationRequestComponent', () => {
  let component: CkycCreationRequestComponent;
  let fixture: ComponentFixture<CkycCreationRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CkycCreationRequestComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CkycCreationRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
