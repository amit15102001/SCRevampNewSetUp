import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name: 'maskContact'
})
export class MaskContactPipe implements PipeTransform {

    transform(value: any): string {
        if (!value) return '';

        // Trim spaces
        value = value.toString().trim();

        // Detect email
        if (this.isEmail(value)) {
            return this.maskEmail(value);
        }

        // Otherwise treat as mobile number
        return this.maskMobileFour(value);
    }

    private isEmail(value: string): boolean {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    private maskMobileTwo(value: string): string {
        if (value.length <= 2) return '*'.repeat(value.length);
        const lastTwo = value.slice(-2);
        return '*'.repeat(value.length - 2) + lastTwo;
    }

    private maskMobileFour(value: string | number): string {
        if (value === null || value === undefined || value === '') {
          return 'xxxxxxxxxxxx';
        }
      
        const str = String(value).trim();
      
        if (str.length <= 4) {
          return '*'.repeat(str.length);
        }
      
        return '*'.repeat(str.length - 4) + str.slice(-4);
      }

      getMaskedEmail(email: any) {
    if (!email || !String(email).includes('@')) {
      return 'xxxxxxxxxxxx';
    }
  
    const emailStr = String(email).split('');
    const atIndex = emailStr.indexOf('@');
  
    return emailStr
      .map((char, index) =>
        index >= 1 && index <= atIndex - 2 ? '*' : char
      )
      .join('');
  }

    private maskEmail(email: string): string {
        const [username, domain] = email.split('@');

        if (username.length <= 2) {
            return username[0] + "***@" + domain;
        }

        const first = username[0];
        const last = username.slice(-1);
        const maskedMid = "*".repeat(username.length - 2);

        return `${first}${maskedMid}${last}@${domain}`;
    }
}
