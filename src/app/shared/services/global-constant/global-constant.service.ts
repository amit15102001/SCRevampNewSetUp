import { Injectable } from '@angular/core';
import { button_Labels } from '../../constants/button-label';
import { messageInfo } from '../../constants/string-constant-message';

@Injectable({
  providedIn: 'root',
})
export class GlobalConstantService {

  button_Labels=button_Labels;
  messageInfo=messageInfo;
  
}
