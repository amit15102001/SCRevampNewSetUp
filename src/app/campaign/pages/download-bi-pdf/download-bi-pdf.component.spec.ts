import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DownloadBiPdfComponent } from './download-bi-pdf.component';

describe('DownloadBiPdfComponent', () => {
  let component: DownloadBiPdfComponent;
  let fixture: ComponentFixture<DownloadBiPdfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DownloadBiPdfComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DownloadBiPdfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
