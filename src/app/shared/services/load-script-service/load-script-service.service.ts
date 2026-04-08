import { Injectable, Renderer2, RendererFactory2 } from "@angular/core";
@Injectable({
  providedIn: "root",
})
export class LoadScriptServiceService {
  private renderer: Renderer2;
  // loadVfsFonts(url:any): Promise<any> {
  //   return new Promise((resolve, reject) => {
  //     const script = this.renderer.createElement('script');
  //     script.src = url;
  //     this.renderer.appendChild(document.body,script);
  //   });
  // }

  constructor(public rendererFactory: RendererFactory2) {
    this.renderer = rendererFactory.createRenderer(null, null);
  }

  loadPdfmakescripts(url: any): Promise<any> {
    return new Promise((resolve, reject) => {
      const script = this.renderer.createElement("script");
      script.src = url;
      this.renderer.appendChild(document.body, script);
      script.onload = resolve;
    });
  }
}
