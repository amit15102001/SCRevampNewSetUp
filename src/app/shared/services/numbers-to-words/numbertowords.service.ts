import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NumbertowordsService {
  private ones: string[] = [
      "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
      "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
      "Seventeen", "Eighteen", "Nineteen"
  ];

  private tens: string[] = [
      "", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"
  ];

  private scales: string[] = ["", "Thousand", "Lakh", "Crore"];

  constructor() {}

  public numberToWordsIndian(num: number): string {
      if (num === 0) return "zero";

      let result = "";
      let scaleIndex = 0;

      while (num > 0) {
          const part = scaleIndex === 0 ? num % 1000 : num % 100;
          if (part > 0) {
              const scale = this.scales[scaleIndex];
              const word = this.convertToWords(part);
              result = word + (scale ? " " + scale : "") + (result ? " " + result : "");
          }
          num = Math.floor(num / (scaleIndex === 0 ? 1000 : 100));
          scaleIndex++;
      }

      return result.trim();
  }

  private convertToWords(n: number): string {
      if (n < 20) return this.ones[n];
      if (n < 100) return this.tens[Math.floor(n / 10)] + (n % 10 !== 0 ? " " + this.ones[n % 10] : "");
      if (n < 1000) {
          return this.ones[Math.floor(n / 100)] + " hundred" + (n % 100 !== 0 ? " and " + this.convertToWords(n % 100) : "");
      }
      return "";
  }
}
