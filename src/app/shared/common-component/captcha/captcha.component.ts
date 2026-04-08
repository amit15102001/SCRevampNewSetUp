import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';

@Component({
  selector: 'sc-captcha',
  standalone: false,
  templateUrl: './captcha.component.html',
  styleUrl: './captcha.component.scss'
})
export class CaptchaComponent implements OnInit {

  @ViewChild('captchaCanvas', { static: true }) captchaCanvas!: ElementRef<HTMLCanvasElement>;

  @Output() captchaGenerated = new EventEmitter<number>();

  public answer!: number;
  captchaText: any = "";

  ngOnInit(): void {
    this.generateCaptcha();
  }

  // generateCaptcha() {
  //   const canvas = this.captchaCanvas.nativeElement;
  //   const ctx = canvas.getContext('2d')!;

  //   // Generate numbers
  //   const n1 = Math.floor(Math.random() * 100) + 1;
  //   const n2 = Math.floor(Math.random() * 10) + 1;
  //   this.answer = n1 + n2;

  //   // Emit answer to parent
  //   this.captchaGenerated.emit(this.answer);

  //   const text = `${n1} + ${n2}`;

  //   // Clear canvas
  //   ctx.clearRect(0, 0, canvas.width, canvas.height);

  //   // Background
  //   ctx.fillStyle = '#f2f2f2';
  //   ctx.fillRect(0, 0, canvas.width, canvas.height);

  //   // Noise lines
  //   for (let i = 0; i < 12; i++) {
  //     ctx.strokeStyle = '#ccc';
  //     ctx.beginPath();
  //     ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
  //     ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
  //     ctx.stroke();
  //   }

  //   // CAPTCHA text
  //   ctx.font = '28px Arial';
  //   ctx.fillStyle = '#000';
  //   ctx.textBaseline = 'middle';
  //   ctx.textAlign = 'center';
  //   ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  // }

  generateCaptcha = () => {
    var createCaptchaImage = (captchaText: string) => {
      const canvas = document.createElement("canvas");
      canvas.width = 120; // Adjust as needed
      canvas.height = 40; // Adjust as needed
      const ctx = canvas.getContext("2d");

      if (ctx) {
        ctx.font = "24px Arial";
        ctx.fillStyle = "black";
        ctx.fillText(captchaText, 10, 30); // Adjust positioning as needed
      }

      return canvas.toDataURL("image/png");
    };
    var fillCaptcha = () => {
      var getCaptchaDigit1 = () => {
        return Math.floor(Math.random() * 10);
      };

      var getCaptchaDigit2 = () => {
        return Math.floor(Math.random() * 90 + 10);
      };

      return new Promise((resolve, _reject) => {
        var captchaDigit1 =
          Math.random() < 0.5 ? getCaptchaDigit1() : getCaptchaDigit2();
        var captchaDigit2 =
          captchaDigit1.toString().length == 1
            ? getCaptchaDigit2()
            : getCaptchaDigit1();
        this.answer = captchaDigit1 + captchaDigit2;
        this.captchaGenerated.emit(this.answer);
        // this.captchaText = `${captchaDigit1} + ${captchaDigit2} = ${this.answer}`;
         this.captchaText = `${captchaDigit1} + ${captchaDigit2} = `;
        resolve(`${captchaDigit1} + ${captchaDigit2} =?`);
      });
    };

    fillCaptcha().then((captcha: any) => {
      const captchaImageSrc = createCaptchaImage(captcha);
      // this.loginForm.controls.captcha.patchValue(captcha);
      const captchaImageElement = document.getElementById(
        "captchaImage",
      ) as HTMLImageElement;
      if (captchaImageElement) {
        captchaImageElement.src = captchaImageSrc;
      }
    });
  };

  generateVoiceCaptcha = async () => {
    if (!('speechSynthesis' in window)) {
      const captcha = this.captchaText;
      if (!captcha) return;

      await TextToSpeech.speak({
        text: `Your captcha is ${captcha.split('').join(' ')}`,
        rate: 0.5,
        lang: 'en-US'
      });
    }else{
      window.speechSynthesis.cancel();
      try {
        var textToAudio = (text: string) => {
          var msg = new SpeechSynthesisUtterance(
            `Your captcha for login is ${text}. Press speaker button to listen again`,
          );
          msg.rate = 0.5;
          window.speechSynthesis.speak(msg);
        };
        var captcha = this.captchaText
        if (captcha !== undefined && captcha !== null && captcha !== "") {
          textToAudio(captcha.split("").toString().replaceAll(",", ""));
        }
      } catch (error) { }
    }
    
  };
}