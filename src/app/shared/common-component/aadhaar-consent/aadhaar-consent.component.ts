import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { DeviceVerificationService } from '../../services/device-verification/device-verification.service';
import { declarationMap, languageCode } from '../../utils/language';
import { DisplayPopUpComponent } from '../../global-component/display-pop-up/display-pop-up.component';

@Component({
  selector: 'aadhaar-consent',
  standalone: false,
  templateUrl: './aadhaar-consent.component.html',
  styleUrl: './aadhaar-consent.component.scss',
})

export class AadhaarConsentComponent implements OnInit {

  @ViewChild(DisplayPopUpComponent) displayPopUpComponent: DisplayPopUpComponent;
  @Output() consentChange = new EventEmitter<boolean>();
  @ViewChild('audioPlayer') audioPlayer!: ElementRef<HTMLAudioElement>;

  audioSrc: string = '';
  declarationTxt1: string;
  declarationTxt2: string;
  // NEW Declaration
  declarationTxt3 =
    'I hereby give my consent to the Company to consider ';

  declarationTxt4 =
    'the data furnished specified above and in this declaration for the purpose of retrieving KYC identifier from the Central KYC Registry (CKYCR) and to provide/update my KYC details to the CKYCR (i.e. the Central Registry of Securitisation Asset Reconstruction and Security Interest) and vice versa (in case CKYCR informs the Company about an update in data) in the prescribed KYC templates. I hereby further consent to receive information from CKYCR through SMS/email on the above registered number/email address.';
  declarationTxt: string;
  isShowDeclaration: boolean = false;
  isAudioPlayed: boolean = false;
  isMobile = true;
  languages = languageCode;
  declarationMap = declarationMap;
  selectedLanguage = 'EN';
  cb_delaration: boolean = false;
  // NEW Consent Default TRUE
  cb_ckycDeclaration: boolean = true;
  isShowCKYCDeclaration: boolean = false;

  constructor(
    private deviceVerificationService: DeviceVerificationService
  ) { }

  ngOnInit(): void {
    this.isMobile =
      this.deviceVerificationService.getDeviceType() == 'mobile' ? true : false;
    this.onLanguageChange();
  }

  onConsentChange() {
    this.consentChange.emit(this.cb_delaration);
  }

  // NEW METHOD
  onCKYCConsentChange() {
    if (!this.cb_ckycDeclaration) {
      this.displayPopUpComponent.showPopUp(
        'Please select the declaration to proceed further'
      );

      this.cb_ckycDeclaration = true;
    }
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


