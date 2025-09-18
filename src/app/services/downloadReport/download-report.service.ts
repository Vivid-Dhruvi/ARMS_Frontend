import { Injectable } from '@angular/core';
import 'pdfmake/build/pdfmake';
import 'pdfmake/build/vfs_fonts';

declare let pdfMake: any;

@Injectable({
  providedIn: 'root'
})
export class DownloadReportService {

  constructor() {}

  downloadPdf(docDefinition: any, fileName: string = 'report.pdf') {
    if (!docDefinition) {
      console.error('No docDefinition provided');
      return;
    }
    pdfMake.createPdf(docDefinition).download(fileName);
  }

  openPdf(docDefinition: any) {
    if (!docDefinition) {
      console.error('No docDefinition provided');
      return;
    }
    pdfMake.createPdf(docDefinition).open();
  }
}
