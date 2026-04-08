import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ReplaceText',
  standalone: false,
})

export class ReplaceText implements PipeTransform {
  transform(text: any, ...args: any[]): string {
    if (!text) return text;
    else {
      return text?.replace(args[0], args[1]);
    }
  }
}


