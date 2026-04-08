export class PwQuoteModel {

  isQuoteAvailable: boolean;
  minPartialAllowed: number;
  maxPartialAllowed: number;

  constructor(
      isQuoteAvailable: boolean = false,
      minPartialAllowed: string = '',
      maxPartialAllowed: string = ''
  ){
      this.isQuoteAvailable = isQuoteAvailable ? isQuoteAvailable : false;
      this.minPartialAllowed = minPartialAllowed ? Number(minPartialAllowed?.replace('Min:', '')) : 0;
      this.maxPartialAllowed = maxPartialAllowed ? Number(maxPartialAllowed?.replace('Max:', '')) : 0;
  }
}

