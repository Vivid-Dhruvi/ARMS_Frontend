import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

interface filterData {
  keywords: string;
  sortBy: string;
  sortDir: string;
  pageSize: number;
  pageNumber: number;
  filters: { [key: string]: any };
}

@Injectable({
  providedIn: 'root',
})
export class AdvertisingApiService {
  // private apiUrl = `${environment.apiUrl}/advertising`;
  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  getAdvertising(params?: filterData): Observable<any> {
    return this.http.post<any>(this.apiUrl, params);
  }

  getListAdvertisingPackages(params?: any): Observable<any> {
    let httpParams = new HttpParams();

    if (params) {
      Object.keys(params).forEach((key) => {
        const value = (params as any)[key];

        if (value !== null && value !== undefined) {
          // handle nested object (filters)
          if (typeof value === 'object' && !Array.isArray(value)) {
            Object.keys(value).forEach((subKey) => {
              httpParams = httpParams.set(`${key}[${subKey}]`, value[subKey]);
            });
          } else {
            httpParams = httpParams.set(key, value);
          }
        }
      });
    }

    return this.http.get<any>(`${this.apiUrl}/ad-package-cancellations/fetch/cancel-package`, { params: httpParams });
  }

  getMediaTypes(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/creditadjustment/media/fetch`);
  }

  getClients(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/creditadjustment/fetch/agency`);
  }


  getAdvertisingDummy() {
    return {
      content: [
        {
          id: 1,
          clientName: 'TechTrend Sdn Bhd',
          applicantName: 'Ahmad Zulkifli',
          applicantPhone: '60198765432',
          applicantEmail: 'ahmad.zulkifli@techtrend.com',
          applicationDate: '01/07/2025',
          adsPlatformId: 1,
          adsPlatformDesc: 'TV',
          adsTitle: 'TechTrend Product Launch',
          adsCategoryId: 1,
          adsCategoryDesc: 'Tempatan',
          adsTypeId: 1,
          adsTypeDesc: 'Temubual',
          languageId: 1,
          languageDesc: 'Bahasa Melayu',
          duration: '120',
          broadcastDate: '05/07/2025',
          stationId: 1,
          stationDesc: 'RTM 1',
          statusId: 1,
          statusDesc: 'Draf',
          adsDocument: {
            name: 'techtrend_ad_script.pdf',
            size: 1048576,
            type: 'application/pdf',
            url: 'https://api.example.com/files/techtrend_ad_script.pdf',
          },
          adsMaterial: {
            name: 'techtrend_ad_material.mp4',
            size: 20971520,
            type: 'video/mp4',
            url: 'https://api.example.com/files/techtrend_ad_material.mp4',
          },
          supportingDocument: [
            {
              finas: {
                name: 'FINAS_techtrend.pdf',
                size: 524288,
                type: 'application/pdf',
                url: 'https://api.example.com/files/FINAS_techtrend.pdf',
              },
            },
            {
              lpf: {
                name: 'LPF_techtrend.pdf',
                size: 786432,
                type: 'application/pdf',
                url: 'https://api.example.com/files/LPF_techtrend.pdf',
              },
            },
            {
              jakim: {
                name: 'JAKIM_techtrend.pdf',
                size: 655360,
                type: 'application/pdf',
                url: 'https://api.example.com/files/JAKIM_techtrend.pdf',
              },
            },
            {
              notmal: {
                name: 'NOT_techtrend.pdf',
                size: 393216,
                type: 'application/pdf',
                url: 'https://api.example.com/files/NOT_techtrend.pdf',
              },
            },
            {
              mqa: {
                name: 'MQA_techtrend.pdf',
                size: 458752,
                type: 'application/pdf',
                url: 'https://api.example.com/files/MQA_techtrend.pdf',
              },
            },
            {
              foodQC: {
                name: 'FoodQC_techtrend.pdf',
                size: 589824,
                type: 'application/pdf',
                url: 'https://api.example.com/files/FoodQC_techtrend.pdf',
              },
            },
            {
              laborAct: {
                name: 'Akta_Buruh_techtrend.pdf',
                size: 720896,
                type: 'application/pdf',
                url: 'https://api.example.com/files/Akta_Buruh_techtrend.pdf',
              },
            },
            {
              cpr: {
                name: 'Peraturan_PerlindunganPengguna_techtrend.pdf',
                size: 851968,
                type: 'application/pdf',
                url: 'https://api.example.com/files/Peraturan_PerlindunganPengguna_techtrend.pdf',
              },
            },
            {
              dbp: {
                name: 'DBP_techtrend.pdf',
                size: 327680,
                type: 'application/pdf',
                url: 'https://api.example.com/files/DBP_techtrend.pdf',
              },
            },
            {
              lrmp: {
                name: 'LRMP_techtrend.pdf',
                size: 983040,
                type: 'application/pdf',
                url: 'https://api.example.com/files/LRMP_techtrend.pdf',
              },
            },
            {
              others: [
                {
                  file1: {
                    name: 'additional_techtrend.pdf',
                    size: 262144,
                    type: 'application/pdf',
                    url: 'https://api.example.com/files/additional_techtrend.pdf',
                  },
                },
              ],
            },
          ],
        },
        {
          id: 2,
          clientName: 'FreshBites Malaysia',
          applicantName: 'Siti Aishah',
          applicantPhone: '60123459876',
          applicantEmail: 'siti.aishah@freshbites.com',
          applicationDate: '02/07/2025',
          adsPlatformId: 2,
          adsPlatformDesc: 'Radio',
          adsTitle: 'FreshBites Healthy Living',
          adsCategoryId: 2,
          adsCategoryDesc: 'Kakian Asing',
          adsTypeId: 3,
          adsTypeDesc: 'Video Klip',
          languageId: 2,
          languageDesc: 'Bahasa Inggeris',
          duration: '60',
          broadcastDate: '06/07/2025',
          stationId: 2,
          stationDesc: 'RTM Radio 2',
          statusId: 2,
          statusDesc: 'Pengesahan Skrip / Rangka Cerita',
          adsDocument: {
            name: 'freshbites_ad_script.pdf',
            size: 524288,
            type: 'application/pdf',
            url: 'https://api.example.com/files/freshbites_ad_script.pdf',
          },
          adsMaterial: {
            name: 'freshbites_ad_material.mp3',
            size: 3145728,
            type: 'audio/mpeg',
            url: 'https://api.example.com/files/freshbites_ad_material.mp3',
          },
          supportingDocument: [
            {
              finas: {
                name: 'FINAS_freshbites.pdf',
                size: 655360,
                type: 'application/pdf',
                url: 'https://api.example.com/files/FINAS_freshbites.pdf',
              },
            },
            {
              lpf: {
                name: 'LPF_freshbites.pdf',
                size: 589824,
                type: 'application/pdf',
                url: 'https://api.example.com/files/LPF_freshbites.pdf',
              },
            },
            {
              jakim: {
                name: 'JAKIM_freshbites.pdf',
                size: 720896,
                type: 'application/pdf',
                url: 'https://api.example.com/files/JAKIM_freshbites.pdf',
              },
            },
            {
              notmal: {
                name: 'NOT_freshbites.pdf',
                size: 458752,
                type: 'application/pdf',
                url: 'https://api.example.com/files/NOT_freshbites.pdf',
              },
            },
            {
              mqa: {
                name: 'MQA_freshbites.pdf',
                size: 393216,
                type: 'application/pdf',
                url: 'https://api.example.com/files/MQA_freshbites.pdf',
              },
            },
            {
              foodQC: {
                name: 'FoodQC_freshbites.pdf',
                size: 851968,
                type: 'application/pdf',
                url: 'https://api.example.com/files/FoodQC_freshbites.pdf',
              },
            },
            {
              laborAct: {
                name: 'Akta_Buruh_freshbites.pdf',
                size: 327680,
                type: 'application/pdf',
                url: 'https://api.example.com/files/Akta_Buruh_freshbites.pdf',
              },
            },
            {
              cpr: {
                name: 'Peraturan_PerlindunganPengguna_freshbites.pdf',
                size: 983040,
                type: 'application/pdf',
                url: 'https://api.example.com/files/Peraturan_PerlindunganPengguna_freshbites.pdf',
              },
            },
            {
              dbp: {
                name: 'DBP_freshbites.pdf',
                size: 262144,
                type: 'application/pdf',
                url: 'https://api.example.com/files/DBP_freshbites.pdf',
              },
            },
            {
              lrmp: {
                name: 'LRMP_freshbites.pdf',
                size: 524288,
                type: 'application/pdf',
                url: 'https://api.example.com/files/LRMP_freshbites.pdf',
              },
            },
            {
              others: [
                {
                  file1: {
                    name: 'additional_freshbites.pdf',
                    size: 196608,
                    type: 'application/pdf',
                    url: 'https://api.example.com/files/additional_freshbites.pdf',
                  },
                },
              ],
            },
          ],
        },
        {
          id: 3,
          clientName: 'EduSmart Academy',
          applicantName: 'Lim Wei Jie',
          applicantPhone: '60187654321',
          applicantEmail: 'wei.jie@edusmart.com',
          applicationDate: '03/07/2025',
          adsPlatformId: 1,
          adsPlatformDesc: 'TV',
          adsTitle: 'EduSmart Learning Campaign',
          adsCategoryId: 1,
          adsCategoryDesc: 'Tempatan',
          adsTypeId: 2,
          adsTypeDesc: 'Rerayap',
          languageId: 3,
          languageDesc: 'Cina',
          duration: '90',
          broadcastDate: '07/07/2025',
          stationId: 3,
          stationDesc: 'RTM TV 3',
          statusId: 3,
          statusDesc: 'Pengesahan Bahan Siap',
          adsDocument: {
            name: 'edusmart_ad_script.pdf',
            size: 786432,
            type: 'application/pdf',
            url: 'https://api.example.com/files/edusmart_ad_script.pdf',
          },
          adsMaterial: {
            name: 'edusmart_ad_material.mp4',
            size: 25165824,
            type: 'video/mp4',
            url: 'https://api.example.com/files/edusmart_ad_material.mp4',
          },
          supportingDocument: [
            {
              finas: {
                name: 'FINAS_edusmart.pdf',
                size: 458752,
                type: 'application/pdf',
                url: 'https://api.example.com/files/FINAS_edusmart.pdf',
              },
            },
            {
              lpf: {
                name: 'LPF_edusmart.pdf',
                size: 589824,
                type: 'application/pdf',
                url: 'https://api.example.com/files/LPF_edusmart.pdf',
              },
            },
            {
              jakim: {
                name: 'JAKIM_edusmart.pdf',
                size: 327680,
                type: 'application/pdf',
                url: 'https://api.example.com/files/JAKIM_edusmart.pdf',
              },
            },
            {
              notmal: {
                name: 'NOT_edusmart.pdf',
                size: 851968,
                type: 'application/pdf',
                url: 'https://api.example.com/files/NOT_edusmart.pdf',
              },
            },
            {
              mqa: {
                name: 'MQA_edusmart.pdf',
                size: 720896,
                type: 'application/pdf',
                url: 'https://api.example.com/files/MQA_edusmart.pdf',
              },
            },
            {
              foodQC: {
                name: 'FoodQC_edusmart.pdf',
                size: 262144,
                type: 'application/pdf',
                url: 'https://api.example.com/files/FoodQC_edusmart.pdf',
              },
            },
            {
              laborAct: {
                name: 'Akta_Buruh_edusmart.pdf',
                size: 983040,
                type: 'application/pdf',
                url: 'https://api.example.com/files/Akta_Buruh_edusmart.pdf',
              },
            },
            {
              cpr: {
                name: 'Peraturan_PerlindunganPengguna_edusmart.pdf',
                size: 524288,
                type: 'application/pdf',
                url: 'https://api.example.com/files/Peraturan_PerlindunganPengguna_edusmart.pdf',
              },
            },
            {
              dbp: {
                name: 'DBP_edusmart.pdf',
                size: 655360,
                type: 'application/pdf',
                url: 'https://api.example.com/files/DBP_edusmart.pdf',
              },
            },
            {
              lrmp: {
                name: 'LRMP_edusmart.pdf',
                size: 393216,
                type: 'application/pdf',
                url: 'https://api.example.com/files/LRMP_edusmart.pdf',
              },
            },
            {
              others: [
                {
                  file1: {
                    name: 'additional_edusmart.pdf',
                    size: 131072,
                    type: 'application/pdf',
                    url: 'https://api.example.com/files/additional_edusmart.pdf',
                  },
                },
              ],
            },
          ],
        },
        {
          id: 4,
          clientName: 'HealthPlus Clinic',
          applicantName: 'Dr. Priya Sharma',
          applicantPhone: '60134567890',
          applicantEmail: 'priya.sharma@healthplus.com',
          applicationDate: '04/07/2025',
          adsPlatformId: 2,
          adsPlatformDesc: 'Radio',
          adsTitle: 'HealthPlus Wellness Promo',
          adsCategoryId: 1,
          adsCategoryDesc: 'Tempatan',
          adsTypeId: 4,
          adsTypeDesc: 'Live Read Promo',
          languageId: 4,
          languageDesc: 'Tamil',
          duration: '45',
          broadcastDate: '08/07/2025',
          stationId: 4,
          stationDesc: 'RTM Radio 4',
          statusId: 4,
          statusDesc: 'Lulus',
          adsDocument: {
            name: 'healthplus_ad_script.pdf',
            size: 393216,
            type: 'application/pdf',
            url: 'https://api.example.com/files/healthplus_ad_script.pdf',
          },
          adsMaterial: {
            name: 'healthplus_ad_material.mp3',
            size: 2097152,
            type: 'audio/mpeg',
            url: 'https://api.example.com/files/healthplus_ad_material.mp3',
          },
          supportingDocument: [
            {
              finas: {
                name: 'FINAS_healthplus.pdf',
                size: 720896,
                type: 'application/pdf',
                url: 'https://api.example.com/files/FINAS_healthplus.pdf',
              },
            },
            {
              lpf: {
                name: 'LPF_healthplus.pdf',
                size: 393216,
                type: 'application/pdf',
                url: 'https://api.example.com/files/LPF_healthplus.pdf',
              },
            },
            {
              jakim: {
                name: 'JAKIM_healthplus.pdf',
                size: 851968,
                type: 'application/pdf',
                url: 'https://api.example.com/files/JAKIM_healthplus.pdf',
              },
            },
            {
              notmal: {
                name: 'NOT_healthplus.pdf',
                size: 262144,
                type: 'application/pdf',
                url: 'https://api.example.com/files/NOT_healthplus.pdf',
              },
            },
            {
              mqa: {
                name: 'MQA_healthplus.pdf',
                size: 524288,
                type: 'application/pdf',
                url: 'https://api.example.com/files/MQA_healthplus.pdf',
              },
            },
            {
              foodQC: {
                name: 'FoodQC_healthplus.pdf',
                size: 655360,
                type: 'application/pdf',
                url: 'https://api.example.com/files/FoodQC_healthplus.pdf',
              },
            },
            {
              laborAct: {
                name: 'Akta_Buruh_healthplus.pdf',
                size: 983040,
                type: 'application/pdf',
                url: 'https://api.example.com/files/Akta_Buruh_healthplus.pdf',
              },
            },
            {
              cpr: {
                name: 'Peraturan_PerlindunganPengguna_healthplus.pdf',
                size: 458752,
                type: 'application/pdf',
                url: 'https://api.example.com/files/Peraturan_PerlindunganPengguna_healthplus.pdf',
              },
            },
            {
              dbp: {
                name: 'DBP_healthplus.pdf',
                size: 327680,
                type: 'application/pdf',
                url: 'https://api.example.com/files/DBP_healthplus.pdf',
              },
            },
            {
              lrmp: {
                name: 'LRMP_healthplus.pdf',
                size: 589824,
                type: 'application/pdf',
                url: 'https://api.example.com/files/LRMP_healthplus.pdf',
              },
            },
            {
              others: [
                {
                  file1: {
                    name: 'additional_healthplus.pdf',
                    size: 196608,
                    type: 'application/pdf',
                    url: 'https://api.example.com/files/additional_healthplus.pdf',
                  },
                },
              ],
            },
          ],
        },
        {
          id: 5,
          clientName: 'GreenEco Solutions',
          applicantName: 'Mohd Farhan',
          applicantPhone: '60156789012',
          applicantEmail: 'farhan@greeneco.com',
          applicationDate: '05/07/2025',
          adsPlatformId: 1,
          adsPlatformDesc: 'TV',
          adsTitle: 'GreenEco Sustainability Drive',
          adsCategoryId: 2,
          adsCategoryDesc: 'Kakian Asing',
          adsTypeId: 5,
          adsTypeDesc: 'Jingles',
          languageId: 1,
          languageDesc: 'Bahasa Melayu',
          duration: '30',
          broadcastDate: '09/07/2025',
          stationId: 5,
          stationDesc: 'RTM TV 5',
          statusId: 5,
          statusDesc: 'Lulus (Perlukan Bahan Siap)',
          adsDocument: {
            name: 'greeneco_ad_script.pdf',
            size: 655360,
            type: 'application/pdf',
            url: 'https://api.example.com/files/greeneco_ad_script.pdf',
          },
          adsMaterial: {
            name: 'greeneco_ad_material.mp4',
            size: 16777216,
            type: 'video/mp4',
            url: 'https://api.example.com/files/greeneco_ad_material.mp4',
          },
          supportingDocument: [
            {
              finas: {
                name: 'FINAS_greeneco.pdf',
                size: 327680,
                type: 'application/pdf',
                url: 'https://api.example.com/files/FINAS_greeneco.pdf',
              },
            },
            {
              lpf: {
                name: 'LPF_greeneco.pdf',
                size: 983040,
                type: 'application/pdf',
                url: 'https://api.example.com/files/LPF_greeneco.pdf',
              },
            },
            {
              jakim: {
                name: 'JAKIM_greeneco.pdf',
                size: 458752,
                type: 'application/pdf',
                url: 'https://api.example.com/files/JAKIM_greeneco.pdf',
              },
            },
            {
              notmal: {
                name: 'NOT_greeneco.pdf',
                size: 589824,
                type: 'application/pdf',
                url: 'https://api.example.com/files/NOT_greeneco.pdf',
              },
            },
            {
              mqa: {
                name: 'MQA_greeneco.pdf',
                size: 655360,
                type: 'application/pdf',
                url: 'https://api.example.com/files/MQA_greeneco.pdf',
              },
            },
            {
              foodQC: {
                name: 'FoodQC_greeneco.pdf',
                size: 262144,
                type: 'application/pdf',
                url: 'https://api.example.com/files/FoodQC_greeneco.pdf',
              },
            },
            {
              laborAct: {
                name: 'Akta_Buruh_greeneco.pdf',
                size: 851968,
                type: 'application/pdf',
                url: 'https://api.example.com/files/Akta_Buruh_greeneco.pdf',
              },
            },
            {
              cpr: {
                name: 'Peraturan_PerlindunganPengguna_greeneco.pdf',
                size: 393216,
                type: 'application/pdf',
                url: 'https://api.example.com/files/Peraturan_PerlindunganPengguna_greeneco.pdf',
              },
            },
            {
              dbp: {
                name: 'DBP_greeneco.pdf',
                size: 720896,
                type: 'application/pdf',
                url: 'https://api.example.com/files/DBP_greeneco.pdf',
              },
            },
            {
              lrmp: {
                name: 'LRMP_greeneco.pdf',
                size: 524288,
                type: 'application/pdf',
                url: 'https://api.example.com/files/LRMP_greeneco.pdf',
              },
            },
            {
              others: [
                {
                  file1: {
                    name: 'additional_greeneco.pdf',
                    size: 131072,
                    type: 'application/pdf',
                    url: 'https://api.example.com/files/additional_greeneco.pdf',
                  },
                },
              ],
            },
          ],
        },
        {
          id: 6,
          clientName: 'CreativeMedia Co',
          applicantName: 'Emily Tan',
          applicantPhone: '60178901234',
          applicantEmail: 'emily.tan@creativemedia.com',
          applicationDate: '06/07/2025',
          adsPlatformId: 2,
          adsPlatformDesc: 'Radio',
          adsTitle: 'CreativeMedia Brand Awareness',
          adsCategoryId: 1,
          adsCategoryDesc: 'Tempatan',
          adsTypeId: 6,
          adsTypeDesc: 'Lain-lain (Nyatakan)',
          languageId: 5,
          languageDesc: 'Lain-lain (Nyatakan)',
          duration: '150',
          broadcastDate: '10/07/2025',
          stationId: 6,
          stationDesc: 'RTM Radio 6',
          statusId: 7,
          statusDesc: 'Ditolak',
          adsDocument: {
            name: 'creativemedia_ad_script.pdf',
            size: 524288,
            type: 'application/pdf',
            url: 'https://api.example.com/files/creativemedia_ad_script.pdf',
          },
          adsMaterial: {
            name: 'creativemedia_ad_material.mp3',
            size: 4194304,
            type: 'audio/mpeg',
            url: 'https://api.example.com/files/creativemedia_ad_material.mp3',
          },
          supportingDocument: [
            {
              finas: {
                name: 'FINAS_creativemedia.pdf',
                size: 589824,
                type: 'application/pdf',
                url: 'https://api.example.com/files/FINAS_creativemedia.pdf',
              },
            },
            {
              lpf: {
                name: 'LPF_creativemedia.pdf',
                size: 262144,
                type: 'application/pdf',
                url: 'https://api.example.com/files/LPF_creativemedia.pdf',
              },
            },
            {
              jakim: {
                name: 'JAKIM_creativemedia.pdf',
                size: 983040,
                type: 'application/pdf',
                url: 'https://api.example.com/files/JAKIM_creativemedia.pdf',
              },
            },
            {
              notmal: {
                name: 'NOT_creativemedia.pdf',
                size: 327680,
                type: 'application/pdf',
                url: 'https://api.example.com/files/NOT_creativemedia.pdf',
              },
            },
            {
              mqa: {
                name: 'MQA_creativemedia.pdf',
                size: 851968,
                type: 'application/pdf',
                url: 'https://api.example.com/files/MQA_creativemedia.pdf',
              },
            },
            {
              foodQC: {
                name: 'FoodQC_creativemedia.pdf',
                size: 458752,
                type: 'application/pdf',
                url: 'https://api.example.com/files/FoodQC_creativemedia.pdf',
              },
            },
            {
              laborAct: {
                name: 'Akta_Buruh_creativemedia.pdf',
                size: 720896,
                type: 'application/pdf',
                url: 'https://api.example.com/files/Akta_Buruh_creativemedia.pdf',
              },
            },
            {
              cpr: {
                name: 'Peraturan_PerlindunganPengguna_creativemedia.pdf',
                size: 655360,
                type: 'application/pdf',
                url: 'https://api.example.com/files/Peraturan_PerlindunganPengguna_creativemedia.pdf',
              },
            },
            {
              dbp: {
                name: 'DBP_creativemedia.pdf',
                size: 524288,
                type: 'application/pdf',
                url: 'https://api.example.com/files/DBP_creativemedia.pdf',
              },
            },
            {
              lrmp: {
                name: 'LRMP_creativemedia.pdf',
                size: 393216,
                type: 'application/pdf',
                url: 'https://api.example.com/files/LRMP_creativemedia.pdf',
              },
            },
            {
              others: [
                {
                  file1: {
                    name: 'additional_creativemedia.pdf',
                    size: 196608,
                    type: 'application/pdf',
                    url: 'https://api.example.com/files/additional_creativemedia.pdf',
                  },
                },
              ],
            },
          ],
        },
      ],
      totalRecords: 6,
    };
  }

  getAdvertisingDetailsDummy() {
    return {
      content: [
        {
          id: 1,
          clientName: 'TechTrend Sdn Bhd',
          applicantName: 'Ahmad Zulkifli',
          applicantPhone: '60198765432',
          applicantEmail: 'ahmad.zulkifli@techtrend.com',
          applicationDate: '01/07/2025',
          adsPlatformId: 1,
          adsPlatformDesc: 'TV',
          adsTitle: 'TechTrend Product Launch',
          adsCategoryId: 1,
          adsCategoryDesc: 'Tempatan',
          adsTypeId: 1,
          adsTypeDesc: 'Temubual',
          languageId: 1,
          languageDesc: 'Bahasa Melayu',
          duration: '120',
          broadcastDate: '05/07/2025',
          stationId: 1,
          stationDesc: 'RTM 1',
          statusId: 1,
          statusDesc: 'Draf',
          adsDocument: {
            name: 'techtrend_ad_script.pdf',
            size: 1048576,
            type: 'application/pdf',
            url: 'https://api.example.com/files/techtrend_ad_script.pdf',
          },
          adsMaterial: {
            name: 'techtrend_ad_material.mp4',
            size: 20971520,
            type: 'video/mp4',
            url: 'https://api.example.com/files/techtrend_ad_material.mp4',
          },
          supportingDocument: [
            {
              finas: {
                name: 'FINAS_techtrend.pdf',
                size: 524288,
                type: 'application/pdf',
                url: 'https://api.example.com/files/FINAS_techtrend.pdf',
              },
            },
            {
              lpf: {
                name: 'LPF_techtrend.pdf',
                size: 786432,
                type: 'application/pdf',
                url: 'https://api.example.com/files/LPF_techtrend.pdf',
              },
            },
            {
              kkliu: {
                name: 'KKLIU_techtrend.pdf',
                size: 786432,
                type: 'application/pdf',
                url: 'https://api.example.com/files/KKLIUtechtrend.pdf',
              },
            },
            {
              jakim: {
                name: 'JAKIM_techtrend.pdf',
                size: 655360,
                type: 'application/pdf',
                url: 'https://api.example.com/files/JAKIM_techtrend.pdf',
              },
            },
            {
              notmal: {
                name: 'NOT_techtrend.pdf',
                size: 393216,
                type: 'application/pdf',
                url: 'https://api.example.com/files/NOT_techtrend.pdf',
              },
            },
            {
              mqa: {
                name: 'MQA_techtrend.pdf',
                size: 458752,
                type: 'application/pdf',
                url: 'https://api.example.com/files/MQA_techtrend.pdf',
              },
            },
            {
              foodQC: {
                name: 'FoodQC_techtrend.pdf',
                size: 589824,
                type: 'application/pdf',
                url: 'https://api.example.com/files/FoodQC_techtrend.pdf',
              },
            },
            {
              laborAct: {
                name: 'Akta_Buruh_techtrend.pdf',
                size: 720896,
                type: 'application/pdf',
                url: 'https://api.example.com/files/Akta_Buruh_techtrend.pdf',
              },
            },
            {
              cpr: {
                name: 'Peraturan_PerlindunganPengguna_techtrend.pdf',
                size: 851968,
                type: 'application/pdf',
                url: 'https://api.example.com/files/Peraturan_PerlindunganPengguna_techtrend.pdf',
              },
            },
            {
              dbp: {
                name: 'DBP_techtrend.pdf',
                size: 327680,
                type: 'application/pdf',
                url: 'https://api.example.com/files/DBP_techtrend.pdf',
              },
            },
            {
              lrmp: {
                name: 'LRMP_techtrend.pdf',
                size: 983040,
                type: 'application/pdf',
                url: 'https://api.example.com/files/LRMP_techtrend.pdf',
              },
            },
            {
              others: {
                    name: 'additional_techtrend.pdf',
                    size: 262144,
                    type: 'application/pdf',
                    url: 'https://api.example.com/files/additional_techtrend.pdf',
                  }

            },
          ],
        },
      ],
      totalRecords: 1,
    };
  }

  getPackageListDummy() {
    return {
      content: [
        {
          id: 1,
          receiptNo: '',
          contractNo: 'RTM/IKL/2025/001',
          clientName: 'Media Kreatif Sdn. Bhd.',
          mediaType: '1',
          mediaTypeDesc: 'Radio',
          receiptDate: '',
          statusId: 1,
          statusDesc: 'Semak',
        },
        {
          id: 2,
          receiptNo: '',
          contractNo: 'RTM-PI-2025-00124',
          clientName: 'Healthy Fit Sdn.Bhd',
          mediaType: '2',
          mediaTypeDesc: 'TV',
          receiptDate: '',
          statusId: 1,
          statusDesc: 'Semak',
        },
        {
          id: 3,
          receiptNo: 'RESIT-2025-00125',
          contractNo: 'RTM/IKL/2025/001',
          clientName: "D'bakery",
          mediaType: '2',
          mediaTypeDesc: 'Radio',
          receiptDate: '14 Jul 2025',
          statusId: 2,
          statusDesc: 'Kemaskini',
        },
        {
          id: 4,
          receiptNo: 'RESIT-2025-00126',
          contractNo: 'RTM-PI-2025-00124',
          clientName: 'Mega Kreatif Sdn. Bhd.',
          mediaType: '4',
          mediaTypeDesc: 'Media Digital',
          receiptDate: '13 Jul 2025',
          statusId: 3,
          statusDesc: 'Kuiri',
        },
        {
          id: 5,
          receiptNo: 'RESIT-2025-00127',
          contractNo: 'RTM/IKL/2025/001',
          clientName: 'Kementerian Komunikasi',
          mediaType: '3',
          mediaTypeDesc: 'Billboard',
          receiptDate: '14 Jul 2025',
          statusId: 4,
          statusDesc: 'Telah Bayar',
        }
      ],
      totalRecords:5,
    };
  }
  getScriptTvDummy(){
    return{
      content: [
        {
          id: 1,
          number: 1,
          agencyName: 'Media Gemilang Sdn Bhd',
          applicationType: 'Semakan Skrip',
          applicationDate: '01 Jul 2025',
          statusDesc: 'Draf',
        },
           {
          id: 2,
          number: 2,
          agencyName: 'Studio Kreatif Pro',
          applicationType: 'Bahan Siap',
          applicationDate: '28 Jun 2025',
          statusDesc: 'Dalam Semakan',
        },
           {
          id: 3,
          number: 3,
          agencyName: 'Xpose Agency',
          applicationType: 'Semakan Skrip',
          applicationDate: '12 Jun 2025',
          statusDesc: 'Dibatalkan',
        },
           {
          id: 4,
          number: 4,
          agencyName: 'Mawar Merah Sdn Bhd',
          applicationType: 'Bahan Siap',
          applicationDate: '08 Jun 2025',
          statusDesc: 'Lulus',
        },
      ],
      totalRecords: 1,
    }
  }
}
