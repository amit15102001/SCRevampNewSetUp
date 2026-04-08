import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { EncryptionService } from '../encryption/encryption.service';
import { LoanDataModel } from './loan-data-model';
import { ApiServiceService } from '../api-service/api-service.service';

@Injectable({
  providedIn: 'root',
})
export class LoanDataService {

  constructor(
    private apiService: ApiServiceService,
    private encryptionService: EncryptionService,
  ) {}

  private loanData = new BehaviorSubject<LoanDataModel>(this.getSavedData());

  public loanData$ = this.loanData.asObservable().pipe(
    map((loanData: LoanDataModel) => {
      if (
        loanData.isPolicyHolderSignied?.isPHSigned &&
        loanData.isPolicyHolderSignied.esignPHDocId
      ) {
        console.log(loanData, "loanData");
        const { loanFormPDF, ...rest } = loanData;
        console.log("sdfghjk", loanData.loanFormPDF);

        return loanData;

        // return rest as LoanDataModel;
      }
      console.log(loanData, "loanData");
      return loanData;
    }),
  );



  getSavedData(): LoanDataModel {
    const savedData = localStorage.getItem("loanData");
    return savedData ? JSON.parse(savedData) : {};
  }

  saveData(data: Partial<LoanDataModel>) {
    const currentData = this.loanData.value;
    const updatedData = { ...currentData, ...data };
    this.loanData.next(updatedData);
    localStorage.setItem("loanData", JSON.stringify(updatedData));
  }

  clearData() {
    localStorage.removeItem("loanData");
    this.loanData.next({});
  }

  unSubScribe() {
    this.loanData.unsubscribe();
  }
}
