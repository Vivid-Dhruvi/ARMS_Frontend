import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NzButtonComponent } from 'ng-zorro-antd/button';

@Component({
  selector: 'app-commissioning',
  standalone: true,
  imports: [
    CommonModule,
    NzButtonComponent
  ],
  templateUrl: './commissioning.component.html',
  styleUrl: './commissioning.component.scss'
})
export class CommissioningComponent implements OnInit{
  resultData: string = ''; // Default value
  resultText: { heading: string; text: string } = { heading: 'Keputusan', text: '' };
  commissionId: any;
  pdfUrl: string | null = null;
  packageId: any;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe(queryParams => {
      this.resultData = queryParams['resultType'] || 'success';
      this.resultText = this.setResultText();
      this.commissionId = queryParams['commissionId'] || null;
      this.pdfUrl = queryParams['pdfUrl'] || null;
      this.packageId = queryParams['packageId'] || null;
      console.log(queryParams);
    });
  }

  // Function to get URL query parameters
  getQueryParams(): { [key: string]: string } {
    const params: { [key: string]: string } = {};
    this.activatedRoute.queryParams.subscribe(queryParams => {
      Object.keys(queryParams).forEach(key => {
        params[key] = queryParams[key];
      });
    });
    return params;
  }

  setResultText() {
    switch (this.resultData) {
      case '1': // Agensi Pentauliahan Baharu
        return { heading: 'Permohonan Pentauliahan telah berjaya dihantar', text: 'Sila semak emel untuk semakan permohonan anda' };
      case '2': // Agensi Pentauliahan Baharu
        return { heading: 'Permohonan Pentauliahan Baharu Tidak Diluluskan', text: 'Permohonan tidak diluluskan kerana tidak menepati terma dan syarat seperti dalam peraturan. Sila semak emel anda untuk maklumat seterusnya.' };
      case '3': // Agensi Pentauliahan Baharu
        return { heading: 'Kuiri data yang diisikan dan muat naik dokumen sokongan', text: 'Sila kemaskini permohonan anda untuk dipinda. Data yang diisikan tidak betul dan dokumen yang dimuatnaik tidak jelas ' };
      case '4': // Agensi Pentauliahan Baharu
        return { heading: 'Tahniah, surat permohonan anda telah berjaya lulus', text: 'Sila lengkapkan maklumat permohonan seterusnya' };
      case '5': // Agensi Pentauliahan Baharu
        return { heading: 'Tahniah, Maklumat Jaminan Bank anda telah berjaya dihantar untuk disemak!', text: 'Sila semak emel untuk semakan permohonan anda' };
      case '6': // Agensi Pentauliahan Baharu
        return { heading: 'Kuiri data yang diisikan dan jaminan bank yang dimuat naik', text: 'Sila kemaskini permohonan anda untuk dipinda. Data yang diisikan tidak betul dan dokumen yang dimuatnaik tidak jelas ' };
      case '7': // Agensi Pentauliahan Baharu
        return { heading: 'Permohonan Pentauliahan Baharu Agensi telah diluluskan', text: 'Muat turun surat dan sijil pentauliahan'};
      case '8': // Agensi Pentauliahan Baharu
        return { heading: 'Anda telah mengemas kini maklumat pentauliahan', text: 'Permohonan pindaan kini sedang menunggu semakan semula oleh pihak penyedia' };
      case '9': // Agensi Pentauliahan Baharu
        return { heading: 'Permohonan Pentauliahan Baharu Agensi telah diluluskan', text: 'Muat turun surat dan sijil pentauliahan' };
      case '10': // CP Penyedia Pentauliahan Baharu
        return { heading: 'Permohonan Pentauliahan Baharu telah berjaya dihantar untuk semakan kelulusan', text: 'Sila semak emel untuk maklumat lanjut' };
      case '11': // CP Penyedia Pentauliahan Baharu
        return { heading: 'Permohonan Pentauliahan Baharu telah hantar untuk dipinda oleh pelanggan !', text: 'Sila semak emel untuk maklumat lanjut' };
      case '12': // CP Penyedia Pentauliahan Baharu
        return { heading: 'Semakan Jaminan Bank telah berjaya dihantar untuk semakan kelulusan', text: 'Sila semak emel untuk maklumat lanjut' };
      case '13': // CP Penyedia Pentauliahan Baharu
        return { heading: 'Maklumat Jaminan Bank telah dihantar untuk dipinda oleh Pelanggan', text: 'Sila semak emel untuk maklumat lanjut' };
      case '14': // CP Pelulus Pentauliahan Baharu
        return { heading: 'Permohonan Pentauliahan Baharu telah berjaya diluluskan', text: 'Hantar notifikasi emel kelulusan dan surat permohonan pentauliahan diluluskan' };
      case '15': // CP Pelulus Pentauliahan Baharu
        return { heading: 'Permohonan Pentauliahan Baharu tidak diluluskan', text: 'Permohonan tidak diluluskan kerana tidak menepati terma dan syarat seperti dalam peraturan. <br> Hantar notifikasi emel mengenai status permohonan. ' };
      case '16': // CP Pelulus Pentauliahan Baharu
        return { heading: 'Permohonan Pentauliahan Baharu telah hantar untuk dipinda oleh pelanggan!', text: 'Sila semak emel untuk maklumat lanjut' };
      case '17': // CP Pelulus Pentauliahan Baharu
        return { heading: 'Semakan Jaminan Bank telah berjaya disahkan', text: 'Sila jana kod agensi' };
      case '18': // CP Pelulus Pentauliahan Baharu
        return { heading: 'Semakan Jaminan Bank telah berjaya disahkan', text: 'Sila jana surat dan sijil' };
      case '19': // CP Pelulus Pentauliahan Baharu
        return { heading: 'Semakan Jaminan Bank tidak berjaya disahkan', text: 'Sila semak emel untuk maklumat lanjut' };
      case '20': // CP Pelulus Pentauliahan Baharu
        return { heading: 'Data akan dihantarkan ke Bahagian Pemasaran dan Promosi RTM', text: 'Sila semak emel untuk maklumat lanjut' };
      case '21': // Agensi Pentauliahan Pembaharuan
        return { heading: 'Permohonan Pentauliahan Pembaharuan  Telah Berjaya Dihantar', text: 'Sila semak emel untuk semakan permohonan anda' };
      case '22': // Agensi Pentauliahan Pembaharuan
        return { heading: 'Permohonan Pentauliahan Pembaharuan Tidak Diluluskan', text: 'Permohonan tidak diluluskan kerana tidak menepati terma dan syarat seperti dalam peraturan. <br> Sila semak emel anda untuk maklumat seterusnya.' };
      case '23': // Agensi Pentauliahan Pembaharuan
        return { heading: 'Tahniah, Surat Permohonan Anda Telah Berjaya Lulus', text: 'Sila lengkapkan maklumat permohonan seterusnya' };
      case '24': // Agensi Pentauliahan Pembaharuan
        return { heading: 'Kuiri data yang diisikan dan muat naik dokumen sokongan', text: 'Sila kemaskini permohonan anda untuk dipinda. Data yang diisikan tidak betul dan dokumen yang dimuatnaik tidak jelas' };
      case '25': // Agensi Pentauliahan Pembaharuan
        return { heading: 'Tahniah, Maklumat Jaminan Bank anda telah berjaya dihantar untuk disemak!', text: 'Sila semak emel untuk semakan permohonan anda' };
      case '26': // Agensi Pentauliahan Pembaharuan
        return { heading: 'Kuiri data yang diisikan dan jaminan bank yang dimuat naik', text: 'Sila kemaskini permohonan anda untuk dipinda' };
      case '27': // Agensi Pentauliahan Pembaharuan
        return { heading: 'Permohonan Pentauliahan Pembaharuan Agensi telah diluluskan', text: 'Muat turun surat dan sijil pentauliahan pembaharuan' };
      case '28': // Agensi Pentauliahan Pembaharuan
        return { heading: 'Anda telah mengemas kini maklumat Pentauliahan Pembaharuan', text: 'Permohonan pindaan kini sedang menunggu semakan semula oleh pihak penyedia' };
      case '29': // Agensi Pentauliahan Pembaharuan
        return { heading: 'Permohonan Pentauliahan Pembaharuan agensi telah diluluskan', text: 'Muat turun surat dan sijil pentauliahan' };
      case '30': // CP Penyedia Pentauliahan Pembaharuan
        return { heading: 'Permohonan Pentauliahan Pembaharuan telah berjaya dihantar untuk semakan kelulusan', text: 'Sila semak emel untuk maklumat lanjut' };
      case '31': // CP Penyedia Pentauliahan Pembaharuan
        return { heading: 'Permohonan Pentauliahan Pembaharuan telah hantar untuk dipinda oleh pelanggan !', text: 'Sila semak emel untuk maklumat lanjut' };
      case '32': // CP Penyedia Pentauliahan Pembaharuan
        return { heading: 'Semakan Jaminan Bank telah berjaya dihantar untuk semakan kelulusan', text: 'Sila semak emel untuk maklumat lanjut' };
      case '33': // CP Penyedia Pentauliahan Pembaharuan
        return { heading: 'Maklumat Jaminan Bank telah dihantar untuk dipinda oleh Pelanggan', text: 'Sila semak emel untuk maklumat lanjut' };
      case '34': // CP Pelulus Pentauliahan Pembaharuan
        return { heading: 'Permohonan Pentauliahan Pembaharuan telah berjaya diluluskan', text: 'Hantar notifikasi emel kelulusan dan surat permohonan pentauliahan diluluskan' };
      case '35': // CP Pelulus Pentauliahan Pembaharuan
        return { heading: 'Permohonan Pentauliahan Pembaharuan tidak diluluskan', text: 'Permohonan tidak diluluskan kerana tidak menepati terma dan syarat seperti dalam peraturan. <br> Hantar notifikasi emel mengenai status permohonan.' };
      case '36': // CP Pelulus Pentauliahan Pembaharuan
        return { heading: 'Permohonan Pentauliahan Pembaharuan telah hantar untuk dipinda oleh pelanggan !', text: 'Sila semak emel untuk maklumat lanjut' };
      case '37': // CP Pelulus Pentauliahan Pembaharuan
        return { heading: 'Semakan Jaminan Bank telah berjaya disahkan', text: 'Sila jana surat dan sijil' };
      case '38': // CP Pelulus Pentauliahan Pembaharuan
        return { heading: 'Semakan Jaminan Bank tidak berjaya disahkan', text: 'Sila semak emel untuk maklumat lanjut' };
      case '39': // CP Pelulus Pentauliahan Pembaharuan
        return { heading: 'Data akan dihantarkan ke Bahagian Pemasaran dan Promosi RTM', text: 'Sila semak emel untuk maklumat lanjut' };
      case '40': // Package Demand Letter Generated
        return { heading: 'Surat Tuntutan berjaya dijana !', text: 'Surat tuntutan telah dihantar kepada klien dan anda boleh muat naik terus' };
      case 'package_approved': // Client approved package
        return { heading: 'Pakej iklan ini disahkan !', text: 'Sila muat naik dokumen pakej iklan yang telah ditandatangani dan dicop rasmi' };
      case 'package_rejected': // Client rejected package
        return { heading: 'Pakej iklan ini telah ditolak !', text: 'Sila semak emel untuk maklumat lanjut' };
      default:
        return { heading: 'Keputusan', text: '' };
    }
  }

  goToHome() {
    this.router.navigate(['/dashboard']);
  }

  downloadPdf() {
    if (this.pdfUrl) {
      window.open(this.pdfUrl, '_blank');
    }
  }

  goToPackageList() {
    this.router.navigate(['/advertisement/package']);
  }

  goToUploadDocument() {
    if (this.packageId) {
      this.router.navigate(['/advertisement/package/edit', this.packageId]);
    } else {
      this.router.navigate(['/advertisement/package']);
    }
  }
}
