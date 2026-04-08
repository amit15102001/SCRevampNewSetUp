import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiServiceService } from '../../../../shared/services/api-service/api-service.service';
import { StringConstantService } from '../../../../shared/app-string/string-constant.service';

@Component({
  selector: 'app-introduction-scs',
  standalone: false,
  templateUrl: './introduction-scs.component.html',
  styleUrl: './introduction-scs.component.scss',
})
export class IntroductionScsComponent {
  constructor(private apiService: ApiServiceService,
    public stringConstantService: StringConstantService) { }

  ngOnInit(): void {
    sessionStorage.setItem("product_Code", "2E");
    this.hideHeader()
  }

  hideHeader() {
    this.apiService.hideMainHeader.next(true);
    return new Observable<any>();
  }

}
