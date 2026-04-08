import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[scNoE]',
  standalone: false,
})
export class NumberOnlyDirective {
  constructor(private el: ElementRef<HTMLInputElement>) { }

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if (['e', 'E', '+', '-'].includes(event.key)) {
      event.preventDefault();
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent) {
    const pasteData = event.clipboardData?.getData('text') || '';
    if (/[eE+-]/.test(pasteData)) {
      event.preventDefault();
    }
  }

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = this.el.nativeElement;
    const value = input.value;

    if (/[eE+-]/.test(value)) {
      input.value = value.replace(/[eE+-]/g, '');
    }
  }

}