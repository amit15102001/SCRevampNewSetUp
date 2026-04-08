import { Injectable } from "@angular/core";
import { ApiServiceService } from "../api-service/api-service.service";
import {
  DataUrl,
  DOC_ORIENTATION,
  NgxImageCompressService,
  UploadResponse,
} from "ngx-image-compress";
import { SessionStorageService } from "../web-storage/session-storage.service";
import { ServiceListService } from "../../app-string/service-list.service";

@Injectable({
  providedIn: "root",
})
export class FileProcessingService {
  imagePattern = /image-*/;

  constructor(
    private apiService: ApiServiceService,
    private serviceNameList: ServiceListService,
    private imageCompress: NgxImageCompressService,
    private sessionServ: SessionStorageService,
  ) {}

  //? Harshal 2.0
  getFileSizeInMB(file: any) {
    try {
      return file.size / (1024 * 1024);
    } catch (error) {
      return 0;
    }
  }

  uploadFile() {
    return this.imageCompress
      .uploadFile()
      .then(({ image, orientation, fileName }: UploadResponse) => {
        console.warn("File Name:", fileName);
        console.warn(
          `${image.substring(0, 50)}... (${image.length} characters)`,
        );
      });
  }

  isValidFile(fileExtension: any) {
    if (
      fileExtension == "jpeg" ||
      fileExtension == "png" ||
      fileExtension == "jpg" ||
      fileExtension == "pdf" ||
      fileExtension == "jfif"
    )
      return true;
    return false;
  }

  isImageFile(file: any) {
    // detect image file from base64 data
    var fileType = file.substring(0, 3);
    if (fileType == "iVB" && fileType == "/9j") return true;
    return false;
  }

  validateFileSize(file: any) {
    try {
      var fileSize = this.getFileSizeInMB(file);
      if (fileSize == 0 || fileSize > 1) {
        // showMsg(fileSizeExceededErr);
        return false;
      }
      return true;
    } catch (error) {
      return false;
    }
  }

  compressionEvent(file: any) {
    return new Promise((resolv, reject) => {
      this.imageCompress.compressFile(file, 0).then(
        (resolved: any) => {
          resolv(resolved);
        },
        (rejected: any) => {
          console.log({
            rejected,
          });
        },
      );
    });
  }

  compressFile(file: any) {
    return new Promise((resolve, reject) => {
      var reader = new FileReader();
      reader.onload = (event: any) => {
        var orientation = -1;
        this.imageCompress
          .compressFile(event.target.result, orientation, 50, 50)
          .then((result: any) => {
            const base64 = result!.replace(/^data:(.*;base64,)?/, "");
            resolve(base64);
          })
          .catch(() => {
            reject();
          });
      };
      reader.readAsDataURL(file);
    });

    // return this.imageCompress
    //     .uploadFile()
    //     .then(({ image, orientation, fileName }: UploadResponse) => {
    //         console.warn('File Name:', fileName);
    //         console.warn(
    //             `Original: ${image.substring(0, 50)}... (${
    //                 image.length
    //             } characters)`
    //         );
    //         console.warn(
    //             'Size in bytes was:',
    //             this.imageCompress.byteCount(image)
    //         );

    //         this.imageCompress
    //             .compressFile(image, orientation, 50, 50)
    //             .then((result: DataUrl) => {
    //                 console.warn(
    //                     `Compressed: ${result.substring(0, 50)}... (${
    //                         result.length
    //                     } characters)`
    //                 );
    //                 console.warn(
    //                     'Size in bytes is now:',
    //                     this.imageCompress.byteCount(result)
    //                 );
    //             });
    //     });
  }

  getFileExtension(filePath: any) {
    return new Promise((resolve, reject) => {
      var exten = filePath
        .substr(filePath.lastIndexOf("\\") + 1)
        .split(".")
        .pop();
      if (exten == "exe" || exten == "apk") {
        reject("This file Format cannot be uploaded");
      } else {
        resolve(exten);
      }
    });
  }

  getBase64(file: Blob) {
    return new Promise((resolve, reject) => {
      var reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = function () {
        // let encoded = String(reader.result).replace(/^data:(.*;base64,)?/, '');
        let encoded = String(reader.result);
        if (encoded.length % 4 > 0) {
          encoded += "=".repeat(4 - (encoded.length % 4));
        }
        resolve(encoded);
      };
      reader.onerror = function (error) {
        reject(error);
      };
    });
  }

  isImageFileByFileType(file: any) {
    return file.type.match(this.imagePattern) ? true : false;
  }

  isPDFFile(file: any) {
    return file.type.toLowerCase().includes("pdf") ? true : false;
  }
}
