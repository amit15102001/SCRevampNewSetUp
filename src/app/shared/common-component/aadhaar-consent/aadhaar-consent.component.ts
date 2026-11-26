import {
  Component,
  ElementRef,
  EventEmitter,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { DeviceVerificationService } from '../../services/device-verification/device-verification.service';
import { declarationMap, languageCode } from '../../utils/language';
@Component({
  selector: 'aadhaar-consent',
  standalone: false,
  templateUrl: './aadhaar-consent.component.html',
  styleUrl: './aadhaar-consent.component.scss',
})
export class AadhaarConsentComponent implements OnInit {
  @Output() consentChange = new EventEmitter<boolean>();
  @ViewChild('audioPlayer') audioPlayer!: ElementRef<HTMLAudioElement>;
  audioSrc: string = '';
  declarationTxt1: string;
  declarationTxt2: string;
  declarationTxt: string;
  isShowDeclaration: boolean = false;
  isAudioPlayed: boolean = false;

  isMobile = true;
  languages = languageCode;
  declarationMap = declarationMap;
  selectedLanguage = 'EN';
  cb_delaration: boolean = false;
  constructor(private deviceVerificationService: DeviceVerificationService) {}
  ngOnInit(): void {
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == 'mobile' ? true : false;
    this.onLanguageChange();
  }
  onConsentChange() {
    this.consentChange.emit(this.cb_delaration);
  }

  onLanguageChange() {
    this.isAudioPlayed = false;

    const data =
      this.declarationMap[this.selectedLanguage] || this.declarationMap.EN;
    this.declarationTxt1 = data.short;
    this.declarationTxt2 = data.full;
    this.declarationTxt = `${data.short} ${data.full}`;
    this.isShowDeclaration = false;
    this.setAudioSource();
    // preload selected audio in background
    const preloadAudio = new Audio(this.audioSrc);
    preloadAudio.preload = 'auto';

    preloadAudio.oncanplaythrough = () => {
      this.reloadAudio();
    };
    // this.reloadAudio();
  }
  onAudioPlay() {
    this.isAudioPlayed = true;
  }

  private setAudioSource() {
    const lang = this.languages.find((l) => l.code === this.selectedLanguage);
    console.log(lang);
    // this.audioSrc = lang ? `assets/audio/${lang.file}` : '';

    //sssprod
    this.audioSrc = lang
      ? `https://sbiluatposservices.sbilife.co.in/SmartCareRevampTesting/assets/audio/${lang.file}`
      : '';
  }
  private reloadAudio() {
    // setTimeout(() => {
    //   if (this.audioPlayer) {
    //     const audio = this.audioPlayer.nativeElement;
    //     audio.pause();
    //     audio.currentTime = 0;
    //     audio.load();
    //   }
    // });
    if (this.audioPlayer) {
      const audio = this.audioPlayer.nativeElement;

      audio.pause();
      audio.currentTime = 0;
      audio.load();
    }
  }
}


