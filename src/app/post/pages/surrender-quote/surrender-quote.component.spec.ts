import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SurrenderQuoteComponent } from './surrender-quote.component';

describe('SurrenderQuoteComponent', () => {
  let component: SurrenderQuoteComponent;
  let fixture: ComponentFixture<SurrenderQuoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SurrenderQuoteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SurrenderQuoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
