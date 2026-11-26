import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SurrenderQuoteDetailsComponent } from './surrender-quote-details.component';

describe('SurrenderQuoteDetailsComponent', () => {
  let component: SurrenderQuoteDetailsComponent;
  let fixture: ComponentFixture<SurrenderQuoteDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SurrenderQuoteDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SurrenderQuoteDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
