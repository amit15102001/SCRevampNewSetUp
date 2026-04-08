import { Injectable } from "@angular/core";
import { EncryptionService } from "../encryption/encryption.service";
import { SessionStorageService } from "../web-storage/session-storage.service";
import { ApiServiceService } from "../api-service/api-service.service";
import moment from "moment";
import { ServiceListService } from "../../app-string/service-list.service";
import { UpdatePanService } from "../../common-component/pan-update/update-pan.service";

@Injectable({
  providedIn: "root",
})
export class BankAccountService {
  // accountType: any;
  private custdata: any;

  setcustData(data: any) {
    this.custdata = data;
  }

  // Get data
  getcustData() {
    return this.custdata;
  }

  accountType = [
    {
      discription: 'Cash Credit Account',
      value: 'CCA'
    },
    {
      discription: 'Current Account',
      value: 'CUR'
    },
    {
      discription: 'NRE',
      value: 'NRE'
    },
    {
      discription: 'NRO',
      value: 'NRO'
    },
    {
      discription: 'Savings Account',
      value: 'SAV'
    },
    {
      discription: 'Non-SBI',
      value: 'NSB'
    },
    {
      discription: 'SBI',
      value: 'SBI'
    },
  ]

  constructor(
    private encryptionService: EncryptionService,
    // private updatePanService: UpdatePanService,
    private sessionStorageService: SessionStorageService,
    private apiService: ApiServiceService,
    private serviceNameService: ServiceListService
  ) { }

  // impsTransaction(jsonData: any, loginType?: any, custId?: any) {
  //   console.log("loginType", loginType);

  //   let logintype: string;
  //   if (loginType == "open") {
  //     logintype = "open"
  //   } else {
  //     logintype = "post"
  //   }

  //   return new Promise((resolve, reject) => {
  //     var serviceName = "getKAMS_detail_scr";
  //     let resultTag: string = serviceName + "Result";

  //     console.log("custId", custId, "vb", this.sessionStorageService.getCustomerId());

  //     var AuthKey = this.apiService.get104AuthKey();
  //     var requestBody = `<${serviceName} xmlns="http://tempuri.org/"> 
  //                         <CUI>${this.sessionStorageService.getCustomerId() ? this.sessionStorageService.getCustomerId() : custId}</CUI> 
  //                         <BLN>${JSON.stringify(jsonData)}</BLN>
  //                         <ARK>${AuthKey}</ARK>
  //                         ${this.apiService.getSecurityParameters(
  //       "",
  //       logintype,
  //       true,
  //     )}</${serviceName}>`;
  //     this.apiService
  //       .makePostRequestPOS(serviceName, requestBody) // make post uat
  //       .subscribe((response) => {
  //         //need to uncomment this line
  //         // response = response?.[resultTag];
  //                   response ="jkfH/O2PEQbhXD8tgYQYVvdd4sfFgNX/RU9RXI8Qc+8AXgEvRPIRaxQ/vcXN+lPAEzvxcZ67laez69ZyFuD+tk9yqKA2s3yTgXoUmQS3HlrXgoyy/IpTQ86SLp8Cqbur9wKx7mIITYqx2gRMEURykA0fto54xQQM5F3KNzNDehvttROgdbbFN83j+WdAM0zfZ2lwdtY9pnWMwxomSK/7q9VWpRf3bxj6K5oYW96HwIjDDmZN+d5LqATkhX5D/ArCR4R4VKKNX9hPQMdEK4w+gsSoaza5TNg+fcSR2Y3W2Tky7pUa6/tDZSByliQtmxPtvXh8t8B7ZlnRyh9eI3V106tsFxkgbPorMjEr/P5zLWsbHgfUpvcfdjevTaUMKIN6K7i3eRhzFqOcUNvQ55GPvSIL6ymv8Mw7sSo8J97IEjUjt5mQ22HtbhxScBc6mJwpzBsMcORLhXUEzj8gSjz1Ce/8mHEwHfYEZY+KAYq/ZxTm5R+7BOu05uMJB3EISLt3DN//MJSxF/2DkVQYYLqtgF9CF6ZJb7TbS/Alx8r3Y+zmLSUyaykaHnPuSrxjMJzgtjo54rU3EUO2B5burBKjEpWQRjP/b1GLLUdS0AY0mFP4FItA0TriqF/IoE6No1mClvouWnkGRFOPjgQJYnwfDFXsBI0Py39qDNYgSYUpZwcEvBvP1xFjRZdS5REfrL6YonrZAScf2s3/QO++AaN0bGJlvq6qZaUyGKVouiyxiESjlgtLFYlZIbnz1rqqnYSpti+Qu+NG0ZvkgcwzxlIVc7yVgQukXVP91ggHDpJZAxn2b/uTe6wx8i0APJHg+eNt8LmWtzPCg7RMrBGcBTDbe7goCP+ilwztEl6xbKi8aqoOFZbz4TG62l5gWXEUTYbQ" //64%


  //         // response = `jkfH/O2PEQbhXD8tgYQYVk4CZlzZvfimHXPISILSA3B0iKg1UC1aqksPKcrNK2qLuDZm51ZU202cgpQksf7OKQP/Nn03z2eKkCnBKDs4A9Sb3HPK4+0V+EH7QvFaZx5wXeJT2StaWWdINR9AybZHsxHCzRKLcVB0Gsok6KGp1KaaYYLLXR6vBDsP+nIQFYeppBqhCdbwGQO8I64sW9hYLNup0rNTa+Qo/gjidp0YD5919xLxHySpVbJpf7528zIspYcTSme5lQ4SmnBfcm2ZaRyHl4IGiAgHn5fD+eG++PITT3JyeRLi6f8l5wYGYySR+4A3H390CSrp9lwK3yJere5quQba0jLdWNK7Q5y/xULv2CKtlLXyxrSjEyB3bawfiCZbN5o2TxfDquciAxEuKpL19VwUTICsd8AwJwtGJxOJ/5OPrd0vsAB1VxyG/q7bT0b/RE/PXWwfBKTiAAMa0iMjDCdNxz/HUfsHOG6uBUSeM85SkYPIZiIh0fTf5MRCVhY4Jo9aslgZCDNNtGocuxJ9g98WYZmlNZCnzMDlPxE+iPmtrGsI8CwAxJd2TQhW5n0vJpWzoE6Dwh/8JecaT+n9CZcgxddfUPX3eEvby+TCtsfyfDXDg2GlJMV2hKo5mKak+NF2WTyM2WtNeoE6/2Nf2SOrx2P0llBZfUv6hJsfdeEROL08yHEQL+N1MqbVLbS8rZFGCUf/fqTBkfPjM4tTGfSdgOk777vDvBFIe1lQ5Qax42UQd53Njjyai+2HBdXWVy1D1FYlCRbCAeNkkRzO7Bb9GXjm3moGAkYaAoQhpzGQrZwZjx+MBnp5aVk9/CPzobtS5cMRQXu24MrFVA==`
  //         // let response: any = `jkfH/O2PEQbhXD8tgYQYVk4CZlzZvfimHXPISILSA3B0iKg1UC1aqksPKcrNK2qLuDZm51ZU202cgpQksf7OKQP/Nn03z2eKkCnBKDs4A9Sb3HPK4+0V+EH7QvFaZx5wXeJT2StaWWdINR9AybZHsxHCzRKLcVB0Gsok6KGp1KaaYYLLXR6vBDsP+nIQFYeppBqhCdbwGQO8I64sW9hYLNup0rNTa+Qo/gjidp0YD5919xLxHySpVbJpf7528zIspYcTSme5lQ4SmnBfcm2ZaRyHl4IGiAgHn5fD+eG++PITT3JyeRLi6f8l5wYGYySR+4A3H390CSrp9lwK3yJere5quQba0jLdWNK7Q5y/xULv2CKtlLXyxrSjEyB3bawfiCZbN5o2TxfDquciAxEuKpL19VwUTICsd8AwJwtGJxOJ/5OPrd0vsAB1VxyG/q7bT0b/RE/PXWwfBKTiAAMa0iMjDCdNxz/HUfsHOG6uBUSeM85SkYPIZiIh0fTf5MRCVhY4Jo9aslgZCDNNtGocuxJ9g98WYZmlNZCnzMDlPxE+iPmtrGsI8CwAxJd2TQhW5n0vJpWzoE6Dwh/8JecaT+n9CZcgxddfUPX3eEvby+TCtsfyfDXDg2GlJMV2hKo5mKak+NF2WTyM2WtNeoE6/2Nf2SOrx2P0llBZfUv6hJsfdeEROL08yHEQL+N1MqbVLbS8rZFGCUf/fqTBkfPjM4tTGfSdgOk777vDvBFIe1lQ5Qax42UQd53Njjyai+2HBdXWVy1D1FYlCRbCAeNkkRzO7Bb9GXjm3moGAkYaAoQhpzGQrZwZjx+MBnp5aVk9/CPzobtS5cMRQXu24MrFVA==`
  //         // let response: any = `jkfH/O2PEQbhXD8tgYQYVk4CZlzZvfimHXPISILSA3B0iKg1UC1aqksPKcrNK2qLuDZm51ZU202cgpQksf7OKQP/Nn03z2eKkCnBKDs4A9Sb3HPK4+0V+EH7QvFaZx5wvxWOlGvg2raJmgjDgbapDrkj0w66QZFFRS5x1ewvaFQVN/pehcdRJFKLtJkNw3pXP7KziiAbz8ZUXu6IuUkflADh5jiYMwZFekDwqIENvp0ud91HjzNvYy/PagFxg8ZPV7iyD2Iv3sefyfOnxJxTYigQiZEVIkfTTsARk5KPnSXwAsTHpcaGMUURIHJo/Fktz5+aA/FMosXNTyoCwMsDo45RmGgFIIiEQvGV9SvIW7oLQf5GIj4NJIYYKSFhEMPyPPxIA+8l8n3EcAz9KDn1d1XYYxCpWOw0emIwl/ZsX8MVEoLRzs0RT8taUt6ahTGO8br7XyR/79WeVJXKngisISUum472NPW1whwyhKVo+g7FO9oAr/GTZI2UViq1QZbaFSqHfalannK4qlXNXF+ZWS6U05YLmWMTW11qm/mmP82M2N4moum05Cxf70VdRSw2m989RYHAFhWQT5wR5c8TcGuSeGrcK52tz2Eoeyv6FkVSPwMXJ9Kp8VN3IeTB3/igoujkNAAaUiVkrjmwtwLy7tT46plPsosj33LZNziWiufgrPAw/ihJbWqnMJuVRZqMvWojLMp2zjE3Wl/kjQClX4LEdgSONdZa2BmHZR8gzxtyTlPbSNNhhPfCWK/qCHVNLrY5KsiCpIsNpB+2PKb3PD5GaK/EOYX2CYZjxo7/RS8=`

  //         // response = response?.[resultTag];
  //         response = this.encryptionService.decryptUsingAES256(response);
  //         if (response !== undefined && response !== null && response !== "") {
  //           const jsonObject = JSON.parse(response);
  //           resolve(jsonObject);
  //         } else resolve("0");
  //       });
  //   });
  // }

  // updateBankAccountRequest(bankAccountForm: any, branchCode: any) {
  //   return new Promise((resolve, reject) => {
  //     var serviceName = "bkdetail_updt_scr";
  //     let resultTag = serviceName + "Result";

  //     var AuthKey = this.apiService.get104AuthKey(); //TODO: check for this..
  //     var requestBody = `<${serviceName} xmlns="http://tempuri.org/"> 
  //                           <strDetIn>
  //                             <BLN>${this.sessionStorageService.getCustomerId()}</BLN> 
  //                             <ICO>${bankAccountForm.bankIFSCCode}</ICO>
  //                             <BRC>${branchCode}</BRC>
  //                             <BAN>${bankAccountForm.bankAccNo}</BAN>   
  //                             <BHN>${bankAccountForm.holderName}</BHN>   
  //                             <BAT>${bankAccountForm.bankAccType}</BAT>   
  //                             <ARK>${AuthKey}</ARK>   
  //                             ${this.apiService.getSecurityParameters(
  //                               "",
  //                               "post",
  //                               true,
  //                             )}
  //                           </strDetIn>
  //                         </${serviceName}>`;
  //     this.apiService
  //       .makePostRequestPOS(serviceName, requestBody) // make post uat
  //       .subscribe((response) => {
  //         response = response?.[resultTag];
  //         if (response !== undefined && response !== null && response !== "") {
  //           response = this.encryptionService.decryptUsingAES256(response);
  //           resolve(response);
  //         } else resolve("0");
  //       });
  //   });
  // }

    impsTransaction(jsonData: any) {
 if (this.apiService.FromCampaign) {
     
    return new Promise((resolve, reject) => {
      var serviceName = "getKAMS_detail_sc";
      let resultTag: string = serviceName + "Result";
      var id = sessionStorage.getItem('CustId');
        var data = this.encryptionService.decryptUsingAES256(id);
        ;

      var AuthKey = this.apiService.get104AuthKey();
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/"> 
                          <CUI>${data}</CUI> 
                          <BLN>${JSON.stringify(jsonData)}</BLN>
                          <ARK>${AuthKey}</ARK>
                          ${this.apiService.getSecurityParameters(
        "",
        "open",
        true,
      )}</${serviceName}>`;
      
      this.apiService
        .makePostRequestPOS(serviceName, requestBody) // make post uat
        .subscribe((response) => {
          
          // let response: any = "jkfH/O2PEQbhXD8tgYQYVk4CZlzZvfimHXPISILSA3B0iKg1UC1aqksPKcrNK2qLuDZm51ZU202cgpQksf7OKQP/Nn03z2eKkCnBKDs4A9Sb3HPK4+0V+EH7QvFaZx5wXeJT2StaWWdINR9AybZHsxHCzRKLcVB0Gsok6KGp1KaaYYLLXR6vBDsP+nIQFYeppBqhCdbwGQO8I64sW9hYLNup0rNTa+Qo/gjidp0YD5919xLxHySpVbJpf7528zIspYcTSme5lQ4SmnBfcm2ZaRyHl4IGiAgHn5fD+eG++PITT3JyeRLi6f8l5wYGYySR+4A3H390CSrp9lwK3yJere5quQba0jLdWNK7Q5y/xULv2CKtlLXyxrSjEyB3bawfiCZbN5o2TxfDquciAxEuKpL19VwUTICsd8AwJwtGJxOJ/5OPrd0vsAB1VxyG/q7bT0b/RE/PXWwfBKTiAAMa0iMjDCdNxz/HUfsHOG6uBUSeM85SkYPIZiIh0fTf5MRCVhY4Jo9aslgZCDNNtGocuxJ9g98WYZmlNZCnzMDlPxE+iPmtrGsI8CwAxJd2TQhW5n0vJpWzoE6Dwh/8JecaT+n9CZcgxddfUPX3eEvby+TCtsfyfDXDg2GlJMV2hKo5mKak+NF2WTyM2WtNeoE6/2Nf2SOrx2P0llBZfUv6hJsfdeEROL08yHEQL+N1MqbVLbS8rZFGCUf/fqTBkfPjM4tTGfSdgOk777vDvBFIe1lQ5Qax42UQd53Njjyai+2HBdXWVy1D1FYlCRbCAeNkkRzO7Bb9GXjm3moGAkYaAoQhpzGQrZwZjx+MBnp5aVk9/CPzobtS5cMRQXu24MrFVA=="
          // let response: any = jkfH/O2PEQbhXD8tgYQYVk4CZlzZvfimHXPISILSA3B0iKg1UC1aqksPKcrNK2qLuDZm51ZU202cgpQksf7OKQP/Nn03z2eKkCnBKDs4A9Sb3HPK4+0V+EH7QvFaZx5wvxWOlGvg2raJmgjDgbapDrkj0w66QZFFRS5x1ewvaFQVN/pehcdRJFKLtJkNw3pXP7KziiAbz8ZUXu6IuUkflADh5jiYMwZFekDwqIENvp0ud91HjzNvYy/PagFxg8ZPV7iyD2Iv3sefyfOnxJxTYigQiZEVIkfTTsARk5KPnSXwAsTHpcaGMUURIHJo/Fktz5+aA/FMosXNTyoCwMsDo45RmGgFIIiEQvGV9SvIW7oLQf5GIj4NJIYYKSFhEMPyPPxIA+8l8n3EcAz9KDn1d1XYYxCpWOw0emIwl/ZsX8MVEoLRzs0RT8taUt6ahTGO8br7XyR/79WeVJXKngisISUum472NPW1whwyhKVo+g7FO9oAr/GTZI2UViq1QZbaFSqHfalannK4qlXNXF+ZWS6U05YLmWMTW11qm/mmP82M2N4moum05Cxf70VdRSw2m989RYHAFhWQT5wR5c8TcGuSeGrcK52tz2Eoeyv6FkVSPwMXJ9Kp8VN3IeTB3/igoujkNAAaUiVkrjmwtwLy7tT46plPsosj33LZNziWiufgrPAw/ihJbWqnMJuVRZqMvWojLMp2zjE3Wl/kjQClX4LEdgSONdZa2BmHZR8gzxtyTlPbSNNhhPfCWK/qCHVNLrY5KsiCpIsNpB+2PKb3PD5GaK/EOYX2CYZjxo7/RS8=

          response ="jkfH/O2PEQbhXD8tgYQYVvdd4sfFgNX/RU9RXI8Qc+8AXgEvRPIRaxQ/vcXN+lPAEzvxcZ67laez69ZyFuD+tk9yqKA2s3yTgXoUmQS3HlrXgoyy/IpTQ86SLp8Cqbur9wKx7mIITYqx2gRMEURykA0fto54xQQM5F3KNzNDehvttROgdbbFN83j+WdAM0zfZ2lwdtY9pnWMwxomSK/7q9VWpRf3bxj6K5oYW96HwIjDDmZN+d5LqATkhX5D/ArCR4R4VKKNX9hPQMdEK4w+gsSoaza5TNg+fcSR2Y3W2Tky7pUa6/tDZSByliQtmxPtvXh8t8B7ZlnRyh9eI3V106tsFxkgbPorMjEr/P5zLWsbHgfUpvcfdjevTaUMKIN6K7i3eRhzFqOcUNvQ55GPvSIL6ymv8Mw7sSo8J97IEjUjt5mQ22HtbhxScBc6mJwpzBsMcORLhXUEzj8gSjz1Ce/8mHEwHfYEZY+KAYq/ZxTm5R+7BOu05uMJB3EISLt3DN//MJSxF/2DkVQYYLqtgF9CF6ZJb7TbS/Alx8r3Y+zmLSUyaykaHnPuSrxjMJzgtjo54rU3EUO2B5burBKjEpWQRjP/b1GLLUdS0AY0mFP4FItA0TriqF/IoE6No1mClvouWnkGRFOPjgQJYnwfDFXsBI0Py39qDNYgSYUpZwcEvBvP1xFjRZdS5REfrL6YonrZAScf2s3/QO++AaN0bGJlvq6qZaUyGKVouiyxiESjlgtLFYlZIbnz1rqqnYSpti+Qu+NG0ZvkgcwzxlIVc7yVgQukXVP91ggHDpJZAxn2b/uTe6wx8i0APJHg+eNt8LmWtzPCg7RMrBGcBTDbe7goCP+ilwztEl6xbKi8aqoOFZbz4TG62l5gWXEUTYbQ" //64%

          // response = response?.[resultTag];
          response = this.encryptionService.decryptUsingAES256(response);
          if (response !== undefined && response !== null && response !== "") {
            const jsonObject = JSON.parse(response);
            resolve(jsonObject);
          } else resolve("0");
        });
    });
 } else {
  // 
     
    return new Promise((resolve, reject) => {
      var serviceName = "getKAMS_detail_scr";
      let resultTag: string = serviceName + "Result";

      var AuthKey = this.apiService.get104AuthKey();
      var requestBody = `<${serviceName} xmlns="http://tempuri.org/"> 
                          <CUI>${this.sessionStorageService.getCustomerId()}</CUI> 
                          <BLN>${JSON.stringify(jsonData)}</BLN>
                          <ARK>${AuthKey}</ARK>
                          ${this.apiService.getSecurityParameters(
        "",
        "open",
        true,
      )}</${serviceName}>`;
      this.apiService
        .makePostRequestPOS(serviceName, requestBody) // make post uat
        .subscribe((response) => {
          console.log(response,"ressss")
          
          // let response: any = "jkfH/O2PEQbhXD8tgYQYVk4CZlzZvfimHXPISILSA3B0iKg1UC1aqksPKcrNK2qLuDZm51ZU202cgpQksf7OKQP/Nn03z2eKkCnBKDs4A9Sb3HPK4+0V+EH7QvFaZx5wXeJT2StaWWdINR9AybZHsxHCzRKLcVB0Gsok6KGp1KaaYYLLXR6vBDsP+nIQFYeppBqhCdbwGQO8I64sW9hYLNup0rNTa+Qo/gjidp0YD5919xLxHySpVbJpf7528zIspYcTSme5lQ4SmnBfcm2ZaRyHl4IGiAgHn5fD+eG++PITT3JyeRLi6f8l5wYGYySR+4A3H390CSrp9lwK3yJere5quQba0jLdWNK7Q5y/xULv2CKtlLXyxrSjEyB3bawfiCZbN5o2TxfDquciAxEuKpL19VwUTICsd8AwJwtGJxOJ/5OPrd0vsAB1VxyG/q7bT0b/RE/PXWwfBKTiAAMa0iMjDCdNxz/HUfsHOG6uBUSeM85SkYPIZiIh0fTf5MRCVhY4Jo9aslgZCDNNtGocuxJ9g98WYZmlNZCnzMDlPxE+iPmtrGsI8CwAxJd2TQhW5n0vJpWzoE6Dwh/8JecaT+n9CZcgxddfUPX3eEvby+TCtsfyfDXDg2GlJMV2hKo5mKak+NF2WTyM2WtNeoE6/2Nf2SOrx2P0llBZfUv6hJsfdeEROL08yHEQL+N1MqbVLbS8rZFGCUf/fqTBkfPjM4tTGfSdgOk777vDvBFIe1lQ5Qax42UQd53Njjyai+2HBdXWVy1D1FYlCRbCAeNkkRzO7Bb9GXjm3moGAkYaAoQhpzGQrZwZjx+MBnp5aVk9/CPzobtS5cMRQXu24MrFVA=="
          // let response: any = jkfH/O2PEQbhXD8tgYQYVk4CZlzZvfimHXPISILSA3B0iKg1UC1aqksPKcrNK2qLuDZm51ZU202cgpQksf7OKQP/Nn03z2eKkCnBKDs4A9Sb3HPK4+0V+EH7QvFaZx5wvxWOlGvg2raJmgjDgbapDrkj0w66QZFFRS5x1ewvaFQVN/pehcdRJFKLtJkNw3pXP7KziiAbz8ZUXu6IuUkflADh5jiYMwZFekDwqIENvp0ud91HjzNvYy/PagFxg8ZPV7iyD2Iv3sefyfOnxJxTYigQiZEVIkfTTsARk5KPnSXwAsTHpcaGMUURIHJo/Fktz5+aA/FMosXNTyoCwMsDo45RmGgFIIiEQvGV9SvIW7oLQf5GIj4NJIYYKSFhEMPyPPxIA+8l8n3EcAz9KDn1d1XYYxCpWOw0emIwl/ZsX8MVEoLRzs0RT8taUt6ahTGO8br7XyR/79WeVJXKngisISUum472NPW1whwyhKVo+g7FO9oAr/GTZI2UViq1QZbaFSqHfalannK4qlXNXF+ZWS6U05YLmWMTW11qm/mmP82M2N4moum05Cxf70VdRSw2m989RYHAFhWQT5wR5c8TcGuSeGrcK52tz2Eoeyv6FkVSPwMXJ9Kp8VN3IeTB3/igoujkNAAaUiVkrjmwtwLy7tT46plPsosj33LZNziWiufgrPAw/ihJbWqnMJuVRZqMvWojLMp2zjE3Wl/kjQClX4LEdgSONdZa2BmHZR8gzxtyTlPbSNNhhPfCWK/qCHVNLrY5KsiCpIsNpB+2PKb3PD5GaK/EOYX2CYZjxo7/RS8=

          response ="jkfH/O2PEQbhXD8tgYQYVvdd4sfFgNX/RU9RXI8Qc+8AXgEvRPIRaxQ/vcXN+lPAEzvxcZ67laez69ZyFuD+tk9yqKA2s3yTgXoUmQS3HlrXgoyy/IpTQ86SLp8Cqbur9wKx7mIITYqx2gRMEURykA0fto54xQQM5F3KNzNDehvttROgdbbFN83j+WdAM0zfZ2lwdtY9pnWMwxomSK/7q9VWpRf3bxj6K5oYW96HwIjDDmZN+d5LqATkhX5D/ArCR4R4VKKNX9hPQMdEK4w+gsSoaza5TNg+fcSR2Y3W2Tky7pUa6/tDZSByliQtmxPtvXh8t8B7ZlnRyh9eI3V106tsFxkgbPorMjEr/P5zLWsbHgfUpvcfdjevTaUMKIN6K7i3eRhzFqOcUNvQ55GPvSIL6ymv8Mw7sSo8J97IEjUjt5mQ22HtbhxScBc6mJwpzBsMcORLhXUEzj8gSjz1Ce/8mHEwHfYEZY+KAYq/ZxTm5R+7BOu05uMJB3EISLt3DN//MJSxF/2DkVQYYLqtgF9CF6ZJb7TbS/Alx8r3Y+zmLSUyaykaHnPuSrxjMJzgtjo54rU3EUO2B5burBKjEpWQRjP/b1GLLUdS0AY0mFP4FItA0TriqF/IoE6No1mClvouWnkGRFOPjgQJYnwfDFXsBI0Py39qDNYgSYUpZwcEvBvP1xFjRZdS5REfrL6YonrZAScf2s3/QO++AaN0bGJlvq6qZaUyGKVouiyxiESjlgtLFYlZIbnz1rqqnYSpti+Qu+NG0ZvkgcwzxlIVc7yVgQukXVP91ggHDpJZAxn2b/uTe6wx8i0APJHg+eNt8LmWtzPCg7RMrBGcBTDbe7goCP+ilwztEl6xbKi8aqoOFZbz4TG62l5gWXEUTYbQ" //64%

          // response = response?.[resultTag];
          response = this.encryptionService.decryptUsingAES256(response);
          if (response !== undefined && response !== null && response !== "") {
            const jsonObject = JSON.parse(response);
            resolve(jsonObject);
          } else resolve("0");
        });
    });
 }
  }


  updateBankAccountRequest(
    bankAccountForm: any,
    custId?: any,
    polydataObj?: any,
    loginType?: any
  ) {
    return new Promise((resolve, reject) => {

      let logintype;
      if (loginType == "open") {
        logintype = "open"
      } else {
        logintype = "post"
      }
      const serviceName = (
        this.serviceNameService.apiNameList.updatebankAccountReq as any
      )?.[logintype];


      let resultTag = serviceName + "Result";
      const accountType = this.accountType.find((x: any) =>
        x.discription
          .toLowerCase()
          .includes(bankAccountForm.bankAccType.trim().toLowerCase())
      )?.value;
      var AuthKey = this.apiService.get104AuthKey();
      let requestBody;
      if (logintype != "post") {
        const custIdParts = polydataObj.custId.split("|");
        const otp = custIdParts[custIdParts.length - 2];

        const dob = moment(polydataObj.dob, "YYYY-MM-DD").format("MM/DD/YYYY");

        requestBody = `<${serviceName} xmlns="http://tempuri.org/"> 
                           
                              <BLN>${this.sessionStorageService.getCustomerId() ? this.sessionStorageService.getCustomerId() : custId}</BLN> 
                              <ICO>${bankAccountForm?.bankIFSCCode}</ICO>
                              <BRC></BRC>
                              <BAN>${bankAccountForm?.bankAccNo}</BAN>   
                              <BHN>${bankAccountForm?.holderName}</BHN>   
                              <BAT>${accountType}</BAT>
                              <DOC></DOC>   
                              <ARK>${AuthKey}</ARK> 
                              <DBO>${dob}</DBO>
                              <PLO>${polydataObj.policyNumber}</PLO>
                              <OTT>${otp}</OTT>
                          </${serviceName}>`;
      } else {
        requestBody = `<${serviceName} xmlns="http://tempuri.org/"> 
                           
                              <BLN>${this.sessionStorageService.getCustomerId() ? this.sessionStorageService.getCustomerId() : custId}</BLN> 
                              <ICO>${bankAccountForm?.bankIFSCCode}</ICO>
                              <BRC></BRC>
                              <BAN>${bankAccountForm?.bankAccNo}</BAN>   
                              <BHN>${bankAccountForm?.holderName}</BHN>   
                              <BAT>${accountType}</BAT>
                              <DOC></DOC>   
                              <ARK>${AuthKey}</ARK> 
                              ${this.apiService.getSecurityParameters(
          "",
          logintype,
          true
        )}
                          </${serviceName}>`;
      }

      this.apiService
        .makePostRequestPOS(serviceName, requestBody) // make post uat
        .subscribe((response) => {
          response = response?.[resultTag];
          if (response !== undefined && response !== null && response !== "") {
            response = this.encryptionService.decryptUsingAES256(response);
            resolve(response);
          } else resolve("0");
        });
    });
  }

  getExistingBankAccountDetails(logintype?: any,
    poldataObj?: any): Promise<any> {
    // 
    return new Promise(async (resolve, reject) => {
      try {

        const serviceName = (
          this.serviceNameService.apiNameList.getExistingBankAccountDtls as any
        )?.[logintype];
        // const serviceName = "getBankAccDetail_sc";
        const resultTag = `${serviceName}Result`;
        const AuthKey = this.apiService.get104AuthKey();
        const customerId = this.sessionStorageService.getCustomerId()
          ? this.sessionStorageService.getCustomerId()
          : this.getcustData();
        let requestBody;

        if (logintype != "post") {
          console.log('[POLICY OBJ]:',poldataObj);
          
          const custIdParts = poldataObj.custId.split("|");
          const otp = custIdParts[custIdParts.length - 2];

          // const dob = moment(poldataObj.dob, "YYYY-MM-DD").format("MM/DD/YYYY");

          requestBody = `<${serviceName} xmlns="http://tempuri.org/">
              <BLN>${poldataObj.policyNumber}</BLN>
              <ARK>${poldataObj.dob}</ARK>
              <AKY>${AuthKey}</AKY>
              <CUI>${poldataObj.holderId}</CUI>
              <OTT>${otp}</OTT>
            </${serviceName}>`;
        } else {
          requestBody = `
            <${serviceName} xmlns="http://tempuri.org/">
              <cust_id>${customerId}</cust_id>
              <strAuthKey>${AuthKey}</strAuthKey>
              ${this.apiService.getSecurityParameters("", "post", true)}
            </${serviceName}>`;
        }
        this.apiService.makePostRequestPOS(serviceName, requestBody).subscribe(
          (response: any) => {
            try {
              if (!response || !response[resultTag]) {
                console.error("Invalid response or missing resultTag");
                return resolve("0");
              }
              let parsedResponse;
              if (logintype != "post") {
                response = response?.[resultTag];
                response = this.encryptionService.decryptUsingAES256(response);
                console.log("ressssss", response);
                parsedResponse = JSON.parse(response);
              } else {
                parsedResponse = JSON.parse(response[resultTag]);
              }

              const xmlData =
                parsedResponse?.ClientCreateRetrieveUpdateResponse?.xml;

              if (!xmlData) {
                console.error("No XML data found in response");
                return resolve("0");
              }

              const convertedData = this.convertKeysToUnderscore(xmlData);
              console.log("Converted Data:", convertedData);

              const dates = convertedData?.TableMIR_CLI_BNK_ACCT_DT_T || [];
              let latestIndex = -1;
              let latestDate: Date | null = null;

              dates.forEach((item: any, index: number) => {
                const dateStr = item?.MIR_CLI_BNK_ACCT_DT_T;
                if (dateStr) {
                  const currentDate = new Date(dateStr);
                  if (!latestDate || currentDate > latestDate) {
                    latestDate = currentDate;
                    latestIndex = index;
                  }
                }
              });

              if (latestIndex === -1) {
                console.warn("No valid dates found");
                return resolve("0");
              }

              const ExistedAccInfo = {
                existingIFSC:
                  convertedData?.TableMIR_IFSC_CD_T?.[latestIndex]
                    ?.MIR_IFSC_CD_T,
                existingBankName:
                  convertedData?.TableMIR_BNK_NM_T?.[latestIndex]?.MIR_BNK_NM_T,
                existingAccountNo:
                  convertedData?.TableMIR_BNK_ACCT_ID_T?.[latestIndex]
                    ?.MIR_BNK_ACCT_ID_T,
                existingAccType:
                  convertedData?.TableMIR_BNK_ACCT_TYP_CD_T?.[latestIndex]
                    ?.MIR_BNK_ACCT_TYP_CD_T,
                existingHolderName:
                  convertedData?.TableMIR_BNK_ACCT_HLDR_NM_T?.[latestIndex]
                    ?.MIR_BNK_ACCT_HLDR_NM_T,
              };

              console.log("Extracted Account Info:", ExistedAccInfo);
              return resolve(ExistedAccInfo);
            } catch (innerErr) {
              console.error("Error parsing or processing response:", innerErr);
              return reject(innerErr);
            }
          }, (error) => {
            console.error("API request failed:", error);
            return reject(error);
          });

      } catch (err) {
        console.error("Unexpected error:", err);
        reject(err);
      }
    });
  }


  convertKeysToUnderscore = (obj: any): any => {
    if (Array.isArray(obj)) {
      return obj.map(this.convertKeysToUnderscore); // now 'this' is preserved
    } else if (obj !== null && typeof obj === 'object') {
      return Object.keys(obj).reduce((acc, key) => {
        const newKey = key.replace(/-/g, '_');
        acc[newKey] = this.convertKeysToUnderscore(obj[key]);
        return acc;
      }, {} as any);
    }
    return obj;
  }
}
