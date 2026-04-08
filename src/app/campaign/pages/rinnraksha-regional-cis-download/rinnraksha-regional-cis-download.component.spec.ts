import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RinnrakshaRegionalCisDownloadComponent } from './rinnraksha-regional-cis-download.component';

describe('RinnrakshaRegionalCisDownloadComponent', () => {
  let component: RinnrakshaRegionalCisDownloadComponent;
  let fixture: ComponentFixture<RinnrakshaRegionalCisDownloadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RinnrakshaRegionalCisDownloadComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RinnrakshaRegionalCisDownloadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
