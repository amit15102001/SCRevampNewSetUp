export class DocumentDataModel {
    type: string;
    name: string;
    notation: string;
    data: any;
    value: string = "";
    base64: string;
    fileName: string;
    ext: string;
    newFileName: string;
    isUploaded: boolean;
  
    constructor(
      type: string,
      name: string,
      notation: string = "",
      data: any = "",
      value: any = "",
      base64: string = "",
      fileName: string = "",
      ext: string = "",
      newFileName: string = "",
      isUploaded: boolean = false,
    ) {
      this.type = type;
      this.name = name;
      this.notation = notation;
      this.data = data;
      this.value = value;
      this.base64 = base64 ? base64 : "";
      this.fileName = fileName ? fileName : "";
      this.ext = ext ? ext : "";
      this.newFileName = newFileName ? newFileName : "";
      this.isUploaded = isUploaded ? isUploaded : false;
    }
  }
  