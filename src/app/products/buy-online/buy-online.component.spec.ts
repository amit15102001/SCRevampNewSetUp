import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuyOnlineComponent } from './buy-online.component';

describe('BuyOnlineComponent', () => {
  let component: BuyOnlineComponent;
  let fixture: ComponentFixture<BuyOnlineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BuyOnlineComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuyOnlineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
