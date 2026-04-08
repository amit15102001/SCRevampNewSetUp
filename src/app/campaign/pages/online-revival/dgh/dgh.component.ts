import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EncryptionService } from '../../../../shared/services/encryption/encryption.service';

@Component({
  selector: 'app-dgh',
  standalone: false,
  templateUrl: './dgh.component.html',
  styleUrl: './dgh.component.scss',
})
export class DghComponent {
  constructor(
    private route: ActivatedRoute,
    private encryptService: EncryptionService,
  ) {
    
  }

  policyNo = "";
  preLoginType: any = "pre";
   ngOnInit(): void {
    if (history.state?.policy !== "" && history.state?.policy !== undefined) {
      this.policyNo = history.state?.policy;
    }
  }
}
