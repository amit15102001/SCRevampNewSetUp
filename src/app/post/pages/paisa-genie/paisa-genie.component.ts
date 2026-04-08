import { Component } from '@angular/core';
import { DeviceVerificationService } from '../../../shared/services/device-verification/device-verification.service';

@Component({
  selector: 'app-paisa-genie',
  standalone: false,
  templateUrl: './paisa-genie.component.html',
  styleUrl: './paisa-genie.component.scss',
})
export class PaisaGenieComponent {
 isIphoneDevice: boolean = true;
  constructor(public deviceService: DeviceVerificationService) {}

  ngOnInit(): void {
    if (!this.deviceService.isIOS()) this.isIphoneDevice = false;
  }
}
