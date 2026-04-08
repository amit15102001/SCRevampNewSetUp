import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhatsappCheckBoxComponent } from './whatsapp-check-box.component';

describe('WhatsappCheckBoxComponent', () => {
  let component: WhatsappCheckBoxComponent;
  let fixture: ComponentFixture<WhatsappCheckBoxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WhatsappCheckBoxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WhatsappCheckBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
