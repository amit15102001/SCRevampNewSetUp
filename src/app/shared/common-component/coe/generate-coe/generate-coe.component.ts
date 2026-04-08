import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
  Inject,
  PLATFORM_ID,
} from '@angular/core';
import { DisplayPopUpComponent } from '../../../global-component/display-pop-up/display-pop-up.component';
import { Languages } from '../languages';
import { NgModel } from '@angular/forms';
import { Observable, Subject, finalize, switchMap, tap } from 'rxjs';
import { ApiServiceService } from '../../../services/api-service/api-service.service';
import { SendMailService } from '../../../services/send-mail/send-mail.service';
import { ServiceListService } from '../../../app-string/service-list.service';
import { CoePdfService } from '../coe-pdf/coe-pdf.service';
import { StringConstantService } from '../../../app-string/string-constant.service';
import { RouteParamsService } from '../../../services/route-params/route-params.service';
import { environment } from '../../../../../environments/environment';
import * as faceapi from 'face-api.js';
import moment from 'moment';
import { isPlatformBrowser } from '@angular/common';
import { Capacitor } from '@capacitor/core';
import { WebcamImage } from 'ngx-webcam';
import { ENDPOINTS } from '../../../utils/endpoints';
import { CryptoService } from '../../../services/cypto-service/crypto.service';
import { CoeService } from '../../../services/coe/coe.service';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Router } from '@angular/router';
import { BasePostComponent } from '../../../../post/pages/base-post/base-post.component';

@Component({
  selector: 'app-generate-coe',
  standalone: false,
  templateUrl: './generate-coe.component.html',
  styleUrl: './generate-coe.component.scss',
})
export class GenerateCoeComponent extends BasePostComponent implements OnInit {
  @ViewChild(DisplayPopUpComponent)
  displayPopUpComponent: DisplayPopUpComponent;

  @Input() inputData: any;
  // @Output() popupMsg = new EventEmitter();
  coe_annuitant_dob: any;
  coe_annuitant_name: any;
  coe_annuitant_policy: any;
  coe_annuitant_address: any;
  coe_annuitant_email: any;

  imgB64: any;

  @Input()
  set coeData(coeData: any) {
    if (!coeData || !coeData.data) {
      this._coeData = {};
      return;
    }

    this.coe_annuitant_dob = coeData.data.DATEOFBIRTHOFANNUITANT;
    this.coe_annuitant_name = coeData.data.NAMEOFANNUITANT;
    this.coe_annuitant_no = coeData.data.ANNUITY_NO;
    this.coe_annuitant_mobile = coeData.data.CONTACTMOBILE;
    this.coe_annuitant_policy = coeData.data.POLICY_NO;
    this.coe_annuitant_address = coeData.data.ADDRESS;
    this.coe_annuitant_email = coeData.data.EMAILID;
    this._coeData = coeData;
  }

  get coeData(): any {
    return this._coeData;
  }

  _coeData: any = {};
  coe_annuitant_mobile: any;
  coe_annuitant_no: any;
  disclaimer: any;
  isrecorded = false;
  coePdfBase64: any;
  language = 'English';
  languagesData: any = new Languages();
  coecheckbox = false;
  fileNames: any = {};
  Object = Object;
  policyNumberSelectId: any;
  isPolicyInvalid: any;
  annuityNoList = new Array();
  videoInput: any;
  detection: any;
  startCamer: boolean = false;
  photoCaptured = false;
  isEnvDevelopment: boolean = false;
  isRecorded = false;
  photoSuccess: boolean = false;
  videoSuccess: boolean = false;
  recordingTimeLeft: number = 15;
  recordingInterval: any;
  videoChunks: Blob[] = [];
  expressions: faceapi.FaceExpressions[] = [];
  isRecordedPlaying = false;

  //------------------ video recording ----------------//
  // @ViewChild("recordedVideo", { static: false })
  // recordVideoElementRef: ElementRef;
  // @ViewChild("videoElementRef", { static: false }) videoElementRef: ElementRef;
  @ViewChild('videoElementRef') videoElementRef!: ElementRef<HTMLVideoElement>;
  @ViewChild('recordedVideoRef')
  recordVideoElementRef!: ElementRef<HTMLVideoElement>;
  @ViewChild('canvas', { static: false }) public canvas: ElementRef;
  @ViewChild('video', { static: false }) video: ElementRef<HTMLVideoElement>;

  videoElement: HTMLVideoElement;
  recordVideoElement: HTMLVideoElement;
  mediaRecorder: MediaRecorder;
  recordedBlobs: Blob[];
  isRecording: boolean = false;
  downloadUrl: string;
  stream: MediaStream | null = null;
  user_video_base64: any;
  canvasVar: any;
  canvasEl: any;
  displaySize: any;
  resizedDetections: any;
  isDisabled: boolean;
  showPhotoError: boolean = false;
  expressionsChanged: any;
  faceDetectionInterval: any;
  submitBtn: NgModel;
  // fileGlobal: File;
  fileGlobal: File | null = null;
  coePdfBlob!: Blob;
  videoBlob!: Blob;
  imageResponse: any;
  //--------------------  end   ---------------------

  //-------------------   camera   ---------------------//

  takeImage = false;
  private trigger: Subject<any> = new Subject();
  public webcamImage!: WebcamImage;
  private nextWebcam: Subject<any> = new Subject();
  userLivePhoto: any = '';

  //---------------------end ------------------------

  constructor(
    private apiService: ApiServiceService,
    private sendMailService: SendMailService,
    private serviceListName: ServiceListService,
    private coePdfService: CoePdfService,
    public stringService: StringConstantService,
    private elRef: ElementRef,
    private routerParams: RouteParamsService,
    private cs: CryptoService,
    private coeservice: CoeService,
    private router: Router,
    @Inject(PLATFORM_ID) private _platform: Object,
  ) {
    super();
  }

  override async ngOnInit() {
    this.isEnvDevelopment = !environment.production;
    if (this.submitBtn) {
      this.submitBtn.isDisabled = true;
    }
    await Promise.all([
      await faceapi.nets.tinyFaceDetector.loadFromUri('assets/models'),
      await faceapi.nets.faceExpressionNet.loadFromUri('assets/models'),
    ]);
    console.log('Face API models loaded');
    this.change_language();
  }

  ngAfterViewInit() {
    const recorded = this.recordVideoElementRef.nativeElement;

    // Listen for when recorded video ends
    recorded.onended = () => {
      this.isRecordedPlaying = false; // Button will now show "Play"
    };
  }

  onPolicySelection() {
    if (this.policyNumberSelectId != '') {
      this.isPolicyInvalid = false;
      this.coeData.data = this.coeData.coeData.filter(
        (coeDetails: any) => coeDetails.ANNUITY_NO == this.policyNumberSelectId,
      )[0];
      var applicatbleDate = this.getDifferenceDays(
        this.coeData.data.COE_END_DATE,
      );
      if (applicatbleDate == null) {
        this.coeData.isDataAvailable = true;
        if (this.coeData.isgroup) {
          this.coe_annuitant_dob = this.coeData.data?.MEMBER_DOB;
          this.coe_annuitant_name = this.coeData.data?.ANNUITANT_NAME;
          this.coe_annuitant_no = this.coeData.data?.ANNUITY_NO;
        } else this.coeData = this.coeData;
      } else {
        this.displayPopUpComponent.showPopUp(
          this.stringService.getCOEDueWillStartMsg.bind(
            this.coeData.data.COE_END_DATE,
          ),
        );
      }
    } else this.isPolicyInvalid = true;
  }

  getDifferenceDays(coeEndDate: any) {
    coeEndDate = this.getDate(coeEndDate);
    var days = moment().diff(coeEndDate, 'days') * -1;
    try {
      if (days > 90 && false) {
        return moment(coeEndDate).subtract(90, 'days').format('DD-MM-YYYY');
      }
    } catch (error) {
      this.displayPopUpComponent.showPopUp('Please try again later.');
    }
    return null;
  }

  getDate(date: any) {
    var temp = date.split('-');
    temp[2] = temp[2].length == 2 ? '20' + temp[2] : temp[2];
    date = temp[0] + '-' + temp[1] + '-' + temp[2];
    return date;
  }

  change_language() {
    this.disclaimer = this.languagesData.languages[this.language];
  }

  async startCamera() {
    this.expressions = [];
    this.resizedDetections = [];
    this.userLivePhoto = undefined;
    this.takeImage = true;

    if (isPlatformBrowser(this._platform) && navigator.mediaDevices) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        const videoEl = this.video.nativeElement as HTMLVideoElement;

        videoEl.srcObject = stream;
        await videoEl.play();

        videoEl.onloadedmetadata = () => {
          this.displaySize = {
            width: videoEl.videoWidth,
            height: videoEl.videoHeight,
          };
        };

        videoEl.style.display = 'block';
        this.canvas.nativeElement.style.display = 'none';
        this.startCamer = true;
      } catch (err) {
        console.error('Camera error:', err);
        this.displayPopUpComponent.showPopUp(
          'Unable to access camera. Please check permissions.',
        );
      }
    }
  }

  // async capturePhoto() {
  //   clearInterval(this.faceDetectionInterval);
  //   let hasExpressionChanged = (expressions: any, lastExpressions: any) => {
  //     if (!lastExpressions) return true; // Assume true if no previous expressions
  //     const changeThreshold = 0.000001; // Adjust this value as needed
  //     const happyExpressionChange = Math.abs(
  //       expressions.happy - lastExpressions.happy,
  //     );
  //     return happyExpressionChange > changeThreshold;
  //   };
  //   const videoEl = this.video.nativeElement as HTMLVideoElement;
  //   const canvasEl = this.canvas.nativeElement as HTMLCanvasElement;
  //   const ctx = canvasEl.getContext('2d', { willReadFrequently: true });
  //   if (!ctx) return;

  //   ctx.drawImage(videoEl, 0, 0, canvasEl.width, canvasEl.height);

  //   (videoEl.srcObject as MediaStream)?.getTracks().forEach(t => t.stop());
  //   videoEl.srcObject = null;
  //   videoEl.style.display = 'none';
  //   canvasEl.style.display = 'block';
  //   this.startCamer = false;

  //   const blob: Blob | null = await new Promise(resolve =>
  //     canvasEl.toBlob(resolve, 'image/jpeg', 0.8)
  //   );

  //   if (!blob) {
  //     this.popupMsg.emit('Failed to capture photo. Please try again.');
  //     return;
  //   }

  //   this.fileGlobal = new File([blob], 'live_photo.jpg', { type: 'image/jpeg' });

  //   // Convert to base64
  //   this.blobToBase64(this.fileGlobal).then(b64 => {
  //     this.imgB64 = b64;

  //     // ✅ Store in userLivePhoto as well for validation
  //     this.userLivePhoto = b64;
  //     this.photoCaptured = true;
  //     console.log("Photo captured & stored in userLivePhoto");
  //   });
  // }

  async capturePhoto() {
    if (this.photoSuccess) return;

    const loaderId = String(Math.random());
    this.apiService.showLoader(loaderId);

    try {
      const videoEl = this.video.nativeElement as HTMLVideoElement;
      const canvasEl = this.canvas.nativeElement as HTMLCanvasElement;
      const ctx = canvasEl.getContext('2d', { willReadFrequently: true });

      if (!ctx) throw new Error('Canvas context not found');

      ctx.drawImage(videoEl, 0, 0, canvasEl.width, canvasEl.height);

      (videoEl.srcObject as MediaStream)?.getTracks().forEach((t) => t.stop());
      videoEl.srcObject = null;
      videoEl.style.display = 'none';
      canvasEl.style.display = 'block';
      this.startCamer = false;

      const blob: Blob | null = await new Promise((resolve) =>
        canvasEl.toBlob(resolve, 'image/jpeg', 0.9),
      );

      if (!blob) throw new Error('Image capture failed');

      this.fileGlobal = new File([blob], 'live_photo.jpg', {
        type: 'image/jpeg',
      });
      this.imgB64 = await this.blobToBase64(this.fileGlobal);
      this.userLivePhoto = this.imgB64;

      const img = await faceapi.bufferToImage(blob);
      const detections = await faceapi.detectAllFaces(
        img,
        new faceapi.TinyFaceDetectorOptions({
          scoreThreshold: 0.6,
        }),
      );

      if (!detections || detections.length === 0) {
        this.displayPopUpComponent.showPopUp(
          'Face not detected. Please look at the camera with proper lighting.',
        );
        this.deletePhoto();
        return;
      }

      if (detections.length > 1) {
        this.displayPopUpComponent.showPopUp(
          'Multiple faces detected. Please ensure only one person is in frame.',
        );
        this.deletePhoto();
        return;
      }

      const face = detections[0];
      const { box } = face;

      const faceArea = box.width * box.height;
      const imageArea = canvasEl.width * canvasEl.height;

      if (faceArea / imageArea < 0.08) {
        this.displayPopUpComponent.showPopUp(
          'Please move closer to the camera.',
        );
        this.deletePhoto();
        return;
      }

      const faceCenterX = box.x + box.width / 2;
      const faceCenterY = box.y + box.height / 2;

      const centerX = canvasEl.width / 2;
      const centerY = canvasEl.height / 2;

      if (
        Math.abs(faceCenterX - centerX) > canvasEl.width * 0.2 ||
        Math.abs(faceCenterY - centerY) > canvasEl.height * 0.2
      ) {
        this.displayPopUpComponent.showPopUp(
          'Please center your face in the frame.',
        );
        this.deletePhoto();
        return;
      }

      this.photoCaptured = true;
      this.photoSuccess = true;

      this.displayPopUpComponent.showPopUp('Photo captured successfully!');
    } catch (error) {
      console.error('Capture photo error:', error);
      this.displayPopUpComponent.showPopUp(
        'Unable to capture photo. Please try again.',
      );
      this.deletePhoto();
    } finally {
      this.apiService.hideLoader(loaderId);
    }
  }

  retakePhoto() {
    // Reset photo state
    this.photoCaptured = false;
    this.photoSuccess = false;
    this.userLivePhoto = null;
    this.imgB64 = null;
    this.fileGlobal = null;

    // Clear canvas
    if (this.canvas?.nativeElement) {
      const ctx = this.canvas.nativeElement.getContext('2d');
      ctx?.clearRect(
        0,
        0,
        this.canvas.nativeElement.width,
        this.canvas.nativeElement.height,
      );
      this.canvas.nativeElement.style.display = 'none';
    }

    // Stop old stream & restart camera
    this.stopCamera();
    this.startCamera();
  }

  // toggleRecordedPlayback() {
  //   const video = this.recordVideoElementRef.nativeElement;

  //   if (video.paused) {
  //     // Play the video
  //     video.play();
  //     this.isRecordedPlaying = true; // Update the flag to indicate the video is playing
  //   } else {
  //     // Pause the video
  //     video.pause();
  //     this.isRecordedPlaying = false; // Update the flag to indicate the video is paused
  //   }
  // }

  async detectFaces() {
    this.elRef.nativeElement
      .querySelector('video')
      .addEventListener('play', async () => {
        this.canvasVar = await faceapi.createCanvas(this.videoInput);
        this.canvasEl = this.canvas.nativeElement;
        this.canvasEl.appendChild(this.canvasVar);
        this.canvasVar.setAttribute('id', 'canvass');
        this.canvasVar.setAttribute(
          'style',
          ` position: fixed;
                top: 0;
                left: 0;`,
        );
        this.displaySize = {
          width: 225,
          height: 300,
        };
        faceapi.matchDimensions(this.canvasVar, this.displaySize);
        if (this.faceDetectionInterval) {
          clearInterval(this.faceDetectionInterval);
        }
        this.faceDetectionInterval = setInterval(async () => {
          this.detection = await faceapi
            .detectAllFaces(
              this.videoInput,
              new faceapi.TinyFaceDetectorOptions(),
            )
            .withFaceExpressions();
          this.resizedDetections = faceapi.resizeResults(
            this.detection,
            this.displaySize,
          );

          if (this.resizedDetections[0] !== undefined) {
            this.isDisabled = false;
            this.expressions[0] = this.resizedDetections[0].expressions;
          } else {
            this.isDisabled = true;
          }
        }, 700);
      });
  }

  // startRecording() {
  //   const loaderId = String(Math.random());
  //   this.apiService.showLoader(loaderId);

  //   navigator.mediaDevices.getUserMedia({ video: { width: 300, height: 150 }, audio: true })
  //     .then((stream) => {
  //       this.videoElement = this.videoElementRef.nativeElement;
  //       this.recordVideoElement = this.recordVideoElementRef.nativeElement;
  //       this.videoElement.srcObject = stream;
  //       this.videoElement.muted = true;

  //       this.stream = stream;
  //       this.recordedBlobs = [];

  //       const options: MediaRecorderOptions = { mimeType: 'video/webm;codecs=vp9', audioBitsPerSecond: 32000 };
  //       this.mediaRecorder = new MediaRecorder(stream, options);

  //       this.mediaRecorder.ondataavailable = (event: BlobEvent) => {
  //         if (event.data && event.data.size > 0) this.recordedBlobs.push(event.data);
  //       };

  //       this.mediaRecorder.onstop = () => {
  //         const videoBlob = new Blob(this.recordedBlobs, { type: 'video/webm' });
  //         this.videoBlob = videoBlob;

  //         if (this.downloadUrl) URL.revokeObjectURL(this.downloadUrl);
  //         this.downloadUrl = URL.createObjectURL(videoBlob);

  //         this.recordVideoElement.src = this.downloadUrl;
  //         this.recordVideoElement.load();

  //         console.log("Video recorded & stored, blob size:", videoBlob.size);
  //         this.displayPopUpComponent.showPopUp("Video recorded successfully!.");
  //         this.videoSuccess = true;
  //       };

  //       this.mediaRecorder.start();
  //       this.isRecording = true;
  //       this.isrecorded = false;

  //       this.recordingTimeLeft = 15;
  //       this.recordingInterval = setInterval(() => {
  //         this.recordingTimeLeft--;
  //         if (this.recordingTimeLeft <= 0) {
  //           clearInterval(this.recordingInterval);
  //           if (this.mediaRecorder && this.mediaRecorder.state === 'recording') this.stopRecording();
  //         }
  //       }, 1000);

  //     })
  //     .catch((err) => {
  //       console.error("Error accessing media devices:", err);
  //       this.displayPopUpComponent.showPopUp("Unable to access camera. Please check permissions.");
  //     })
  //     .finally(() => {
  //       this.apiService.hideLoader(loaderId);
  //     });
  // }

  // stopRecording() {
  //   if (!this.mediaRecorder || this.mediaRecorder.state === "inactive") return;
  //   this.isrecorded = true;
  //   this.mediaRecorder.stop();
  //   this.isRecording = false;
  //   console.log("Recording stopped");
  // }

  playRecording() {
    if (!this.videoBlob || this.videoBlob.size === 0) {
      this.displayPopUpComponent.showPopUp('Cannot Play, no video recorded');
      return;
    }
    this.recordVideoElement.play();
  }

  uploadRecordedVideo(blob: Blob) {
    this.videoBlob = blob;
    console.log('Video captured & stored');
  }

  onDataAvailableEvent() {
    if (!this.mediaRecorder) return;

    this.mediaRecorder.ondataavailable = (event: BlobEvent) => {
      if (event.data && event.data.size > 0) {
        this.recordedBlobs.push(event.data);
        console.log('Data chunk available, size:', event.data.size);
      }
    };
  }

  startRecording() {
    const video = this.videoElementRef.nativeElement;
    const recorded = this.recordVideoElementRef.nativeElement;

    // Reset UI
    recorded.style.opacity = '0';
    recorded.style.pointerEvents = 'none';
    video.style.opacity = '1';
    video.style.pointerEvents = 'auto';

    this.isRecordedPlaying = false;

    navigator.mediaDevices
      .getUserMedia({ video: { width: 300, height: 150 }, audio: true })
      .then((stream) => {
        this.stream = stream;
        this.videoElement = video;
        this.recordVideoElement = recorded;

        this.videoElement.srcObject = stream;
        this.videoElement.muted = true;
        this.videoElement.playsInline = true;
        this.videoElement.onloadedmetadata = () =>
          video.play().catch((err) => console.warn('Play blocked', err));

        this.recordedBlobs = [];
        const options: MediaRecorderOptions = {
          mimeType: 'video/webm',
          audioBitsPerSecond: 32000,
        };

        this.mediaRecorder = new MediaRecorder(stream, options);

        this.mediaRecorder.ondataavailable = (event: BlobEvent) => {
          if (event.data && event.data.size > 0)
            this.recordedBlobs.push(event.data);
        };

        this.mediaRecorder.onstop = () => this.onStopRecordingEvent();

        this.mediaRecorder.start();
        this.isRecording = true;
        this.isrecorded = false;

        // Optional: stop automatically after 15s
        this.recordingTimeLeft = 15;
        this.recordingInterval = setInterval(() => {
          this.recordingTimeLeft--;
          if (this.recordingTimeLeft <= 0) {
            clearInterval(this.recordingInterval);
            if (this.mediaRecorder && this.mediaRecorder.state === 'recording')
              this.stopRecording();
          }
        }, 1000);
      })
      .catch((err) => {
        (console.error('getUserMedia error:', err),
          this.displayPopUpComponent.showPopUp(
            'Unable to access camera. Please check permissions.',
          ));
      });
  }

  stopRecording() {
    if (!this.mediaRecorder || this.mediaRecorder.state === 'inactive') return;

    this.mediaRecorder.stop();
    this.isRecording = false;
  }

  onStopRecordingEvent() {
    console.log('MediaRecorder stopped');

    this.videoBlob = new Blob(this.recordedBlobs, { type: 'video/webm' });
    console.log('Video Blob size:', this.videoBlob.size); // Should be > 0

    if (this.downloadUrl) URL.revokeObjectURL(this.downloadUrl);
    this.downloadUrl = URL.createObjectURL(this.videoBlob);

    this.recordVideoElement.src = this.downloadUrl;
    this.recordVideoElement.load();

    this.isrecorded = true;
    this.showRecordedVideo();

    this.recordVideoElement.onended = () => (this.isRecordedPlaying = false);

    console.log('Video recorded, blob size:', this.videoBlob.size);
    this.videoSuccess = true;
  }

  showRecordedVideo() {
    const recorded = this.recordVideoElementRef.nativeElement;
    const live = this.videoElementRef.nativeElement;

    recorded.style.opacity = '1';
    recorded.style.pointerEvents = 'auto';

    live.style.opacity = '0';
    live.style.pointerEvents = 'none';
  }

  toggleRecordedPlayback() {
    const video = this.recordVideoElementRef.nativeElement;
    if (video.paused) {
      video.play();
      this.isRecordedPlaying = true;
    } else {
      video.pause();
      this.isRecordedPlaying = false;
    }
  }

  setupMediaRecorderEvents() {
    this.onDataAvailableEvent();
    this.onStopRecordingEvent();
  }

  deletePhoto = () => {
    this.userLivePhoto = null;
    this.imgB64 = null;
    this.fileGlobal = null;

    this.photoCaptured = false;
    this.photoSuccess = false;

    // Reset UI
    if (this.canvas?.nativeElement) {
      const ctx = this.canvas.nativeElement.getContext('2d');
      ctx?.clearRect(
        0,
        0,
        this.canvas.nativeElement.width,
        this.canvas.nativeElement.height,
      );
      this.canvas.nativeElement.style.display = 'none';
    }

    // Restart camera
    this.startCamera();
  };

  public getSnapshot(): void {
    this.trigger.next(void 0);
  }

  public captureImg(webcamImage: WebcamImage): void {
    this.webcamImage = webcamImage;
    this.userLivePhoto = webcamImage!.imageAsDataUrl;
    console.info('got webcam image', this.userLivePhoto);
    this.takeImage = !this.takeImage;
  }

  public get invokeObservable(): Observable<any> {
    return this.trigger.asObservable();
  }

  public get nextWebcamObservable(): Observable<any> {
    return this.nextWebcam.asObservable();
  }

  stopCamera() {
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop()); // stops all video/audio tracks
      this.stream = null;
    }
    if (this.videoElement) {
      this.videoElement.srcObject = null;
    }
  }

  //--------------------------end of code ------------------------//

  //---------------------- On submit button -------------------------//

  // 1. Validate form
  // 2. Upload COE PDF
  // 3. Upload  COE Video
  // 4. Sync data(Submit Request)
  // 5. Send COE PDF on Email
  // 6. Open COE PDF

  blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onloadend = () => {
        // result includes: data:application/pdf;base64,...
        const videBS64 = reader.result as string;
        resolve(videBS64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  handleB64(base64: any) {
    this.imgB64 = base64;
  }

  base64ToFile(base64: string, fileName: string): File {
    // base64 looks like: data:application/pdf;base64,JVBERi0xLjcK...
    const arr = base64.split(',');
    const mime = arr[0].match(/:(.*?);/)![1];
    const bstr = atob(arr[1]);

    let n = bstr.length;
    const u8arr = new Uint8Array(n);

    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }

    return new File([u8arr], fileName, { type: mime });
  }

  validateCoe(): boolean {
    if (!this.fileGlobal) {
      this.displayPopUpComponent.showPopUp('Please capture your live photo');
      return false;
    }

    if (!this.videoBlob || this.videoBlob.size === 0 || !this.videoSuccess) {
      this.displayPopUpComponent.showPopUp(
        'Please record your live video with disclaimer',
      );
      return false;
    }

    if (!this.coecheckbox) {
      this.displayPopUpComponent.showPopUp(this.stringService.acceptTNC);
      return false;
    }

    return true;
  }

  async validate() {
    if (!this.validateCoe()) return;

    // ---- Check image ----
    if (!this.fileGlobal) {
      this.displayPopUpComponent.showPopUp('Please capture an image first');
      return;
    }

    // ---- Upload image ----
    const uploadedImage = await new Promise<boolean>((resolve) => {
      // const strRequest = {
      //   policynumber: "07000000701",
      //   AnnuityNo: '',
      //   HolderName: 'Ramagopalarao Nowpada Suryaprakasarao',
      //   DOB: '18/06/1951',
      //   Address: '49-8-5,SREERAMA NILAYAM LALITHANAGAR,Visakhapatnam',
      //   MobileNumber: '9000504432',
      //   EmailID: '',
      //   TYPE: 'TEST',
      //   Source: 'Easy Access PWA'
      // };
      const strRequest = {
        policynumber: this.coe_annuitant_policy,
        AnnuityNo: this.coe_annuitant_no,
        HolderName: this.coe_annuitant_name,
        DOB: this.coe_annuitant_dob,
        Address: this.coe_annuitant_address,
        MobileNumber: this.coe_annuitant_mobile,
        EmailID: this.coe_annuitant_email,
        TYPE: 'TEST',
        Source: 'SmartCare',
      };

      const fd = new FormData();
      fd.append('strRequest', this.apiService.encryptDataFormData(strRequest));

      if (this.fileGlobal) {
        fd.append('file', this.fileGlobal);
      } else {
        this.displayPopUpComponent.showPopUp('Please capture your photo first');
        return;
      }

      const loaderId = String(Math.random());
      this.apiService.showLoader(loaderId);

      this.apiService.postForm(ENDPOINTS.POST.UploadServices_Image, fd).pipe(
        finalize(() => this.apiService.hideLoader(loaderId)),
      )
        .subscribe({
          next: (res: any) => {
            const decryptedStr = this.cs.decryptKey(
              res.response,
              environment.key,
              environment.iv,
            );
            this.imageResponse = JSON.parse(decryptedStr); // <-- now it's an object
            console.log('Image upload response object:', this.imageResponse);
            resolve(true);
          },
          error: () => {
            this.displayPopUpComponent.showPopUp('Image upload failed');
            resolve(false);
          },
        });
    });

    if (!uploadedImage) return; // stop if image upload fails

    //  ---- Upload video ----
    if (!this.videoBlob) {
      this.displayPopUpComponent.showPopUp('Please record a video first');
      return;
    }

    const srNo = this.imageResponse?.Table?.[0]?.SRNO;

    console.log('RESPONSE BODY OF IMAGE', srNo);

    if (!srNo) {
      this.displayPopUpComponent.showPopUp(
        'Image upload response invalid, cannot proceed with video upload',
      );
      return;
    }

    // Then use srNo in your video request
    const strRequest = {
      policynumber: this.coe_annuitant_policy,
      AnnuityNo: this.coe_annuitant_no,
      SrNo: srNo,
    };

    console.log('REQEST BODY OF VIDEO', strRequest);

    const uploadedVideo = await new Promise<boolean>((resolve) => {
      const file = new File([this.videoBlob], 'live_video.mp4', {
        type: 'video/webm',
      });
      // const strRequest = {
      //   policynumber: "07000000701",
      //   AnnuityNo: '',
      //   SrNo: "23"
      // };

      const strRequest = {
        policynumber: this.coe_annuitant_policy,
        AnnuityNo: this.coe_annuitant_no,
        SrNo: srNo,
      };

      console.log('video api request', strRequest);

      const fd = new FormData();
      fd.append('strRequest', this.apiService.encryptDataFormData(strRequest));
      fd.append('file', file);

      const loaderId = String(Math.random());
      this.apiService.showLoader(loaderId);

      this.apiService.postForm(ENDPOINTS.POST.UploadServices_Video, fd,).pipe(
        finalize(() => this.apiService.hideLoader(loaderId)),
      )
        .subscribe({
          next: (res: any) => {
            const decrypted = this.cs.decryptKey(
              res.response,
              environment.key,
              environment.iv,
            );
            console.log('Video upload response:', JSON.parse(decrypted));
            resolve(true);
          },
          error: () => {
            // this.popupMsg.emit("Video upload failed");
            this.displayPopUpComponent.showPopUp('Video upload failed');
            resolve(false);
          },
        });
    });

    if (!uploadedVideo) return; // stop if video upload fails

    // ---- 4️⃣ Prepare COE data ----
    // this.coeData = {
    //   data: {
    //     POLICY_NO: "07000000701",
    //     ANNUITY_NO: "",
    //     NAMEOFANNUITANT: "Ramagopalarao Nowpada Suryaprakasarao",
    //     CONTACTMOBILE: "9000504432",
    //     DOB: "18/06/1951",
    //     Address: "49-8-5,SREERAMA NILAYAM LALITHANAGAR,Visakhapatnam"
    //   }
    // };

    this.coeData = {
      data: {
        POLICY_NO: this.coe_annuitant_policy,
        ANNUITY_NO: this.coe_annuitant_no,
        NAMEOFANNUITANT: this.coe_annuitant_name,
        CONTACTMOBILE: this.coe_annuitant_mobile,
        DOB: this.coe_annuitant_dob,
        Address: this.coe_annuitant_address,
      },
    };

    const base64pdf = await this.coePdfService.createCOE_PDF(
      '',
      '',
      '',
      this.imgB64,
      this.coeData.data,
    );

    // Prepend data URI if it's not already there
    const pdfDataUri = base64pdf.startsWith('data:application/pdf')
      ? base64pdf
      : `data:application/pdf;base64,${base64pdf}`;

    this.stopCamera();
    this.downloadPdf(pdfDataUri, 'COE.pdf');
    this.displayPopUpComponent.showPopUp(
      'Request has been submitted successfully',
      this.goBack,
    );
  }

  goBack = () => {
    if (this.loginType == 'post') {
      this.router.navigate(['post/home']);
    } else {
      this.router.navigate(['/']);
    }
  };

  downloadPdf(base64: string, fileName: string) {
    if (!base64 || typeof base64 !== 'string') {
      console.error('Invalid PDF base64');
      return;
    }

    if (!base64.startsWith('data:application/pdf')) {
      console.error('Not a PDF base64', base64.substring(0, 30));
      return;
    }

    const link = document.createElement('a');
    link.href = base64;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
