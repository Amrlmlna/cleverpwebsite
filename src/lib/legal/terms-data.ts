export type TermsLocale = "id" | "en";

export interface TermsListItem {
  term: string;
  detail?: string;
}

export type TermsBlock =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; ordered: boolean; items: TermsListItem[] };

export interface TermsSection {
  number: number;
  id: string;
  label: string;
  title: string;
  summary: string;
  blocks: TermsBlock[];
}

export interface TermsDocument {
  locale: TermsLocale;
  docName: string;
  pageTitle: string;
  versionLine: string;
  intro: string;
  bindingNotice?: string;
  tocHeading: string;
  backLabel: string;
  eyebrow: string;
  sectionWord: string;
  sections: TermsSection[];
}

export const TERMS_CONTACT_EMAIL = "cvfast-contact@gmail.com";

export const TERMS_DOCUMENTS: Record<TermsLocale, TermsDocument> = {
  "id": {
    "locale": "id",
    "docName": "Syarat & Ketentuan",
    "pageTitle": "Syarat dan Ketentuan CleverCV",
    "versionLine": "Versi 1.0  ·  Berlaku 1 November 2026",
    "intro": "Dokumen ini adalah perjanjian antara kamu dan Clever Labs (\"kami\") tentang penggunaan aplikasi CleverCV. Dengan membuat akun atau memakai layanan, kamu menyetujui syarat ini. Kalau kamu tidak setuju, jangan gunakan layanan.",
    "tocHeading": "Daftar Isi",
    "backLabel": "Kembali ke Beranda",
    "eyebrow": "Dokumen Hukum · CleverCV",
    "sectionWord": "Bagian",
    "sections": [
      {
        "number": 1,
        "id": "section-1",
        "label": "Ringkasan",
        "title": "Ringkasan",
        "summary": "CleverCV alat bantu menulis CV, bukan agen rekrutmen. Kami tidak menjanjikan pekerjaan, dan AI bisa salah.",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "CleverCV adalah alat bantu menulis dan menyesuaikan CV dengan AI. Kami bukan agen rekrutmen, bukan perusahaan penempatan kerja, dan tidak menjanjikan pekerjaan."
              },
              {
                "term": "Kamu memiliki isi CV-mu. Kami hanya memprosesnya untuk menjalankan layanan."
              },
              {
                "term": "Sebagian fitur berbayar. Harga dan ketentuan pembelian ditampilkan di Google Play atau App Store sebelum kamu membayar."
              },
              {
                "term": "AI bisa salah. Periksa setiap CV sebelum dikirim ke perekrut."
              },
              {
                "term": "Kamu dapat menghapus akun kapan saja dari dalam aplikasi."
              }
            ]
          }
        ]
      },
      {
        "number": 2,
        "id": "section-2",
        "label": "Definisi",
        "title": "Definisi",
        "summary": "Layanan, Akun, Konten Kamu, Keluaran AI, Job Hunter Pass, dan Toko Aplikasi punya arti khusus di dokumen ini.",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Layanan",
                "detail": "aplikasi CleverCV, situs, dan fitur yang kami sediakan."
              },
              {
                "term": "Akun",
                "detail": "akses yang kamu buat dengan email, kata sandi, atau akun Google."
              },
              {
                "term": "Konten Kamu",
                "detail": "teks, data, foto, dan berkas yang kamu masukkan, termasuk isi CV, riwayat pekerjaan, dan deskripsi lowongan."
              },
              {
                "term": "Keluaran AI",
                "detail": "teks yang dihasilkan model bahasa berdasarkan permintaanmu."
              },
              {
                "term": "Job Hunter Pass",
                "detail": "paket akses berbayar dengan durasi tertentu."
              },
              {
                "term": "Toko Aplikasi",
                "detail": "Google Play Store atau Apple App Store."
              }
            ]
          }
        ]
      },
      {
        "number": 3,
        "id": "section-3",
        "label": "Akun",
        "title": "Akun dan kelayakan",
        "summary": "Minimal 13 tahun, data harus akurat, dan kamu menjaga kerahasiaan akunmu.",
        "blocks": [
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "Kamu harus berusia minimal 13 tahun. Jika kamu berusia di bawah 18 tahun, kamu hanya boleh memakai Layanan dengan persetujuan orang tua atau wali, dan orang tua atau wali tersebut ikut bertanggung jawab atas penggunaanmu."
              },
              {
                "term": "Kamu wajib memberikan informasi yang akurat dan menjaganya tetap benar. CV yang dibuat dari data palsu adalah tanggung jawabmu."
              },
              {
                "term": "Satu orang sebaiknya menggunakan satu akun. Kamu bertanggung jawab menjaga kerahasiaan kata sandi dan perangkatmu."
              },
              {
                "term": "Kamu bertanggung jawab atas semua aktivitas yang terjadi melalui Akunmu. Beri tahu kami segera jika mencurigai akses tanpa izin."
              },
              {
                "term": "Kami dapat meminta verifikasi tambahan jika terdapat indikasi penyalahgunaan, penipuan, atau pelanggaran syarat ini."
              }
            ]
          }
        ]
      },
      {
        "number": 4,
        "id": "section-4",
        "label": "Layanan",
        "title": "Layanan yang kami sediakan",
        "summary": "Menyusun, menyesuaikan, dan mengekspor CV — tanpa jaminan ketersediaan atau hasil seleksi kerja.",
        "blocks": [
          {
            "type": "paragraph",
            "text": "CleverCV membantu kamu:"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "menyusun CV dari data profil, impor CV lama, atau unggahan transkrip;"
              },
              {
                "term": "menyesuaikan CV dengan deskripsi lowongan tertentu;"
              },
              {
                "term": "memilih templat dan mengekspor CV ke PDF;"
              },
              {
                "term": "menyimpan draf dan riwayat CV;"
              },
              {
                "term": "membeli akses tambahan melalui Job Hunter Pass."
              }
            ]
          },
          {
            "type": "subheading",
            "text": "Yang tidak kami janjikan:"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "ketersediaan tanpa gangguan. Kami dapat melakukan pemeliharaan, dan fitur dapat berubah atau dihentikan;"
              },
              {
                "term": "hasil seleksi kerja dalam bentuk apa pun;"
              },
              {
                "term": "bahwa Keluaran AI bebas dari kesalahan atau cocok untuk posisi tertentu;"
              },
              {
                "term": "bahwa templat tertentu akan tersedia selamanya."
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "Fitur uji coba. Sebagian fitur dapat ditandai sebagai beta. Fitur beta bisa berubah atau dihentikan tanpa pemberitahuan panjang, dan kami akan berusaha memberi tahu sebelum menghentikannya secara permanen."
          }
        ]
      },
      {
        "number": 5,
        "id": "section-5",
        "label": "AI",
        "title": "AI dan Keluaran AI",
        "summary": "Keluaran AI bisa salah dan bukan nasihat profesional. Periksa setiap hasil sebelum dipakai.",
        "blocks": [
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "Keluaran AI dihasilkan secara otomatis dan bisa salah, termasuk mengarang pengalaman, angka, atau sertifikasi. Kamu wajib memeriksa dan menyuntingnya sebelum digunakan."
              },
              {
                "term": "Keluaran AI bukan nasihat hukum, pajak, imigrasi, atau karier profesional. Untuk keputusan penting, konsultasikan dengan manusia yang kompeten."
              },
              {
                "term": "Kami tidak menggunakan hasil AI untuk membuat keputusan otomatis yang berdampak hukum terhadapmu, misalnya menolak akses atau menetapkan skor kelayakan kerja."
              },
              {
                "term": "Kamu tidak boleh mengandalkan CleverCV sebagai satu-satunya sumber kebenaran atas riwayat hidupmu. Data yang kamu masukkan harus dapat kamu buktikan jika perekrut memintanya."
              },
              {
                "term": "Kami dapat membatasi jumlah permintaan AI per akun untuk menjaga kestabilan layanan dan mencegah penyalahgunaan."
              }
            ]
          }
        ]
      },
      {
        "number": 6,
        "id": "section-6",
        "label": "Langganan",
        "title": "Langganan, pembayaran, dan pengembalian dana",
        "summary": "Harga tampil di Google Play atau App Store. Pembatalan lewat toko. Hakmu menurut hukum Indonesia tetap berlaku.",
        "blocks": [
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "Harga",
                "detail": "Harga Job Hunter Pass ditampilkan di Toko Aplikasi sebelum pembelian, dalam mata uang yang berlaku di akunmu. Kami tidak menetapkan atau menagih pembayaran secara langsung."
              },
              {
                "term": "Penagihan",
                "detail": "Pembayaran diproses oleh Google Play atau Apple App Store sesuai ketentuan mereka. Langganan berulang diperpanjang otomatis sampai kamu membatalkannya melalui Toko Aplikasi, paling lambat sesuai tenggat yang ditetapkan toko (umumnya 24 jam sebelum periode berikutnya)."
              },
              {
                "term": "Pembatalan",
                "detail": "Kamu dapat membatalkan kapan saja melalui pengaturan langganan di Toko Aplikasi. Pembatalan menghentikan perpanjangan berikutnya; akses tetap berjalan sampai akhir periode yang sudah dibayar."
              },
              {
                "term": "Pengembalian dana",
                "detail": "Permintaan pengembalian dana diajukan melalui Toko Aplikasi sesuai kebijakan mereka. Hakmu menurut hukum Indonesia tetap berlaku dan tidak dikurangi oleh syarat ini, termasuk hak atas barang atau jasa yang tidak sesuai dengan yang dijanjikan."
              },
              {
                "term": "Perubahan harga",
                "detail": "Kami dapat mengubah harga untuk periode berikutnya. Perubahan tidak berlaku surut dan akan ditampilkan di Toko Aplikasi sebelum kamu membayar."
              },
              {
                "term": "Penghapusan akun dengan langganan aktif",
                "detail": "Menghapus akun akan menghilangkan akses ke sisa periode yang sudah dibayar. Aplikasi akan memperingatkanmu sebelum melanjutkan. Pengembalian dana mengikuti kebijakan Toko Aplikasi dan hukum yang berlaku."
              }
            ]
          }
        ]
      },
      {
        "number": 7,
        "id": "section-7",
        "label": "Konten Kamu",
        "title": "Konten Kamu",
        "summary": "Kamu tetap pemilik isi CV-mu. Kami hanya memprosesnya untuk menjalankan layanan.",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Kamu tetap memiliki Konten Kamu. Kami tidak mengklaim kepemilikan atas isi CV, riwayat pekerjaan, atau berkas yang kamu unggah."
          },
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "Lisensi terbatas",
                "detail": "Kamu memberi kami lisensi non-eksklusif untuk menyimpan, menyalin, mengirim ke penyedia pemrosesan, dan menampilkan Konten Kamu hanya untuk menjalankan Layanan. Lisensi ini berakhir saat kamu menghapus konten atau akun, kecuali salinan yang wajib kami simpan menurut hukum."
              },
              {
                "term": "Jaminan hak",
                "detail": "Kamu menyatakan bahwa kamu berhak atas Konten Kamu dan bahwa memasukkannya tidak melanggar hak orang lain. Jangan mengunggah CV, transkrip, atau data pribadi orang lain tanpa izin mereka."
              },
              {
                "term": "Batas penggunaan",
                "detail": "Kami tidak memakai isi CV-mu untuk melatih model AI publik dan tidak menjualnya."
              },
              {
                "term": "Penyimpanan",
                "detail": "Kamu bertanggung jawab menyimpan salinan CV yang penting. Kami bukan layanan pencadangan dan tidak menjamin pemulihan data yang telah kamu hapus."
              }
            ]
          }
        ]
      },
      {
        "number": 8,
        "id": "section-8",
        "label": "Penggunaan dilarang",
        "title": "Penggunaan yang dilarang",
        "summary": "Data palsu, rekayasa balik, scraping, dan penyalahgunaan lain dapat berujung pada penangguhan akun.",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Kamu tidak boleh:"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "melanggar hukum, termasuk UU ITE dan UU PDP;"
              },
              {
                "term": "membuat CV atau dokumen dengan data palsu, ijazah palsu, atau identitas orang lain;"
              },
              {
                "term": "mengunggah data pribadi orang lain tanpa persetujuan mereka;"
              },
              {
                "term": "menyalin, menjual, atau melisensikan ulang Layanan atau templat kami;"
              },
              {
                "term": "melakukan rekayasa balik, mengakses kode sumber, atau mencoba melewati pembatasan berbayar;"
              },
              {
                "term": "mengotomatiskan akses secara berlebihan, mengambil data secara massal (scraping), atau membebani server;"
              },
              {
                "term": "mengunggah malware atau kode berbahaya;"
              },
              {
                "term": "menggunakan Layanan untuk spam, penipuan, atau menyamar sebagai pihak lain;"
              },
              {
                "term": "mengganggu keamanan atau integritas Layanan."
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "Pelanggaran dapat menyebabkan penangguhan atau penghentian akun sesuai bagian 10."
          }
        ]
      },
      {
        "number": 9,
        "id": "section-9",
        "label": "Kekayaan intelektual",
        "title": "Kekayaan intelektual",
        "summary": "Aplikasi, templat, dan maskot milik Clever Labs. Masukan yang kamu kirim kami pakai untuk memperbaiki layanan.",
        "blocks": [
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "Aplikasi, kode, desain antarmuka, maskot, ilustrasi, dan templat CV adalah milik Clever Labs dan dilindungi hukum."
              },
              {
                "term": "Kami memberimu lisensi terbatas, tidak dapat dialihkan, dan tidak eksklusif untuk memakai Layanan sesuai syarat ini. Lisensi ini berhenti jika akunmu ditutup."
              },
              {
                "term": "Kamu tidak boleh menggunakan merek atau logo kami tanpa izin tertulis."
              },
              {
                "term": "Masukan. Jika kamu mengirim saran atau laporan, kamu mengizinkan kami memakainya untuk memperbaiki Layanan tanpa kewajiban membayar. Kami tidak akan mempublikasikan identitasmu tanpa izin."
              }
            ]
          }
        ]
      },
      {
        "number": 10,
        "id": "section-10",
        "label": "Penangguhan akun",
        "title": "Penangguhan, penghentian, dan penghapusan akun",
        "summary": "Kamu dapat menghapus akun kapan saja; penangguhan tetap mendapat alasan dan kesempatan keberatan.",
        "blocks": [
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "Kamu dapat berhenti kapan saja. Hapus akun melalui menu profil di aplikasi, atau minta melalui kontak di bawah. Penghapusan mengikuti Kebijakan Privasi."
              },
              {
                "term": "Kami dapat menangguhkan Akun jika ada indikasi pelanggaran berat, penipuan, ancaman keamanan, atau kewajiban hukum. Kecuali keadaan mendesak atau diwajibkan hukum, kami akan: memberi tahu alasan penangguhan; memberi kesempatan untuk memperbaiki dalam waktu yang wajar; menjelaskan cara mengajukan keberatan."
              },
              {
                "term": "Penghentian Layanan. Jika kami menghentikan Layanan secara keseluruhan, kami akan memberi pemberitahuan paling lambat 30 hari sebelumnya dan, bila memungkinkan, membantumu mengekspor CV. Hak atas sisa periode berbayar diselesaikan sesuai hukum yang berlaku."
              },
              {
                "term": "Kami tidak menghapus Akun hanya karena kamu menyampaikan keluhan atau meminta hak privasimu."
              }
            ]
          }
        ]
      },
      {
        "number": 11,
        "id": "section-11",
        "label": "Batas tanggung jawab",
        "title": "Batas tanggung jawab",
        "summary": "Layanan disediakan sebagaimana adanya, tetapi kami tidak membatasi tanggung jawab atas kelalaian berat atau hak konsumen.",
        "blocks": [
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "Layanan disediakan sebagaimana adanya. Sejauh diizinkan hukum, kami tidak menjamin bahwa Layanan akan selalu tersedia, bebas kesalahan, atau sesuai dengan kebutuhan tertentu."
              },
              {
                "term": "Kami tidak bertanggung jawab atas keputusan perekrut, hasil seleksi, atau kerugian yang timbul dari isi CV yang kamu buat atau setujui."
              },
              {
                "term": "Yang tidak kami batasi. Tidak ada bagian dari syarat ini yang membatasi tanggung jawab kami atas: kerugian yang timbul dari kesengajaan atau kelalaian berat kami; kematian atau cedera badan; penipuan; hak konsumen yang tidak dapat dikesampingkan menurut UU No. 8 Tahun 1999."
              },
              {
                "term": "Jika kami lalai menjalankan Layanan sesuai perjanjian, kami bertanggung jawab atas kerugian langsung yang wajar dan dapat dibuktikan, sejauh diizinkan hukum."
              },
              {
                "term": "Kamu bertanggung jawab atas kerugian yang timbul karena kamu memberikan data yang melanggar hak orang lain atau memakai Layanan secara melanggar hukum."
              }
            ]
          }
        ]
      },
      {
        "number": 12,
        "id": "section-12",
        "label": "Hukum yang berlaku",
        "title": "Hukum yang berlaku dan penyelesaian sengketa",
        "summary": "Diatur hukum Indonesia — musyawarah dulu 30 hari, lalu BPSK atau pengadilan.",
        "blocks": [
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "Syarat ini diatur oleh hukum Republik Indonesia."
              },
              {
                "term": "Sebelum berperkara, kami memintamu menghubungi kami lebih dulu di cvfast-contact@gmail.com agar sengketa dapat diselesaikan secara musyawarah dalam waktu 30 hari."
              },
              {
                "term": "Jika tidak tercapai kesepakatan, kamu dapat menggunakan mekanisme penyelesaian sengketa konsumen, termasuk Badan Penyelesaian Sengketa Konsumen (BPSK) atau pengadilan yang berwenang di Indonesia, sesuai hakmu sebagai konsumen."
              },
              {
                "term": "Bahasa. Versi Bahasa Indonesia adalah versi yang mengikat. Terjemahan, jika tersedia, hanya untuk kemudahan."
              },
              {
                "term": "Keterpisahan. Jika satu ketentuan dinyatakan tidak sah, ketentuan lain tetap berlaku."
              },
              {
                "term": "Perubahan syarat. Kami dapat memperbarui syarat ini. Perubahan material diberitahukan paling lambat 14 hari sebelum berlaku. Melanjutkan penggunaan berarti kamu menerima versi baru; jika tidak setuju, kamu dapat berhenti dan menghapus akun."
              }
            ]
          }
        ]
      },
      {
        "number": 13,
        "id": "section-13",
        "label": "Kontak",
        "title": "Kontak",
        "summary": "Clever Labs — cvfast-contact@gmail.com. Gunakan subjek email yang jelas agar cepat sampai.",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Clever Labs — pengelola CleverCV"
          },
          {
            "type": "paragraph",
            "text": "Email: cvfast-contact@gmail.com"
          },
          {
            "type": "paragraph",
            "text": "Untuk pertanyaan hukum, privasi, atau keberatan atas penangguhan akun, gunakan subjek email yang jelas agar permintaanmu cepat sampai ke orang yang tepat."
          },
          {
            "type": "subheading",
            "text": "Rujukan hukum"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "UU No. 8 Tahun 1999 tentang Perlindungan Konsumen, khususnya Pasal 18 tentang klausula baku"
              },
              {
                "term": "UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi"
              },
              {
                "term": "UU No. 1 Tahun 2024 tentang Perubahan Kedua atas UU ITE"
              },
              {
                "term": "Kitab Undang-Undang Hukum Perdata, Pasal 1320 dan Pasal 1338 tentang syarat sah dan kekuatan perjanjian"
              }
            ]
          }
        ]
      }
    ]
  },
  "en": {
    "locale": "en",
    "docName": "Terms & Conditions",
    "pageTitle": "CleverCV Terms of Service",
    "versionLine": "Version 1.0  ·  Effective November 1, 2026",
    "intro": "This document is an agreement between you and Clever Labs (\"we\") regarding your use of the CleverCV application. By creating an account or using the service, you agree to these terms. If you do not agree, do not use the service.",
    "bindingNotice": "Versi Bahasa Indonesia adalah versi yang mengikat secara hukum. Terjemahan Bahasa Inggris ini disediakan hanya untuk kemudahan.",
    "tocHeading": "Table of Contents",
    "backLabel": "Back to Home",
    "eyebrow": "Legal Document · CleverCV",
    "sectionWord": "Section",
    "sections": [
      {
        "number": 1,
        "id": "section-1",
        "label": "Summary",
        "title": "Summary",
        "summary": "CleverCV is a CV writing tool, not a recruitment agency. We don’t promise jobs, and AI can be wrong.",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "CleverCV is a tool for writing and tailoring CVs with AI. We are not a recruitment agency, not a job placement company, and we don’t promise employment."
              },
              {
                "term": "You own your CV content. We only process it to run the service."
              },
              {
                "term": "Some features are paid. Prices and purchase terms are shown on Google Play or the App Store before you pay."
              },
              {
                "term": "AI can be wrong. Check every CV before sending it to recruiters."
              },
              {
                "term": "You can delete your account anytime from within the app."
              }
            ]
          }
        ]
      },
      {
        "number": 2,
        "id": "section-2",
        "label": "Definitions",
        "title": "Definitions",
        "summary": "Service, Account, Your Content, AI Output, Job Hunter Pass, and App Store have specific meanings in this document.",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Service",
                "detail": "the CleverCV app, website, and features we provide."
              },
              {
                "term": "Account",
                "detail": "the access you create with email, a password, or a Google account."
              },
              {
                "term": "Your Content",
                "detail": "the text, data, photos, and files you enter, including CV content, work history, and job descriptions."
              },
              {
                "term": "AI Output",
                "detail": "text generated by the language model based on your request."
              },
              {
                "term": "Job Hunter Pass",
                "detail": "a paid access package with a specific duration."
              },
              {
                "term": "App Store",
                "detail": "Google Play Store or Apple App Store."
              }
            ]
          }
        ]
      },
      {
        "number": 3,
        "id": "section-3",
        "label": "Account",
        "title": "Account and eligibility",
        "summary": "Minimum age 13, data must be accurate, and you keep your account credentials secret.",
        "blocks": [
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "You must be at least 13 years old. If you are under 18, you may only use the Service with parental or guardian consent, and that parent or guardian is also responsible for your use."
              },
              {
                "term": "You must provide accurate information and keep it correct. A CV built from false data is your responsibility."
              },
              {
                "term": "One person should use one account. You are responsible for keeping your password and device secret."
              },
              {
                "term": "You are responsible for all activity that happens through your Account. Tell us immediately if you suspect unauthorized access."
              },
              {
                "term": "We may request additional verification if there are indications of abuse, fraud, or violation of these terms."
              }
            ]
          }
        ]
      },
      {
        "number": 4,
        "id": "section-4",
        "label": "Service",
        "title": "The service we provide",
        "summary": "Build, tailor, and export CVs — without promising uninterrupted availability or hiring outcomes.",
        "blocks": [
          {
            "type": "paragraph",
            "text": "CleverCV helps you:"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "build a CV from profile data, importing an old CV, or uploading transcripts;"
              },
              {
                "term": "tailor a CV to a specific job description;"
              },
              {
                "term": "choose a template and export the CV to PDF;"
              },
              {
                "term": "store drafts and CV history;"
              },
              {
                "term": "buy extra access through the Job Hunter Pass."
              }
            ]
          },
          {
            "type": "subheading",
            "text": "What we don’t promise:"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "uninterrupted availability. We may do maintenance, and features can change or stop;"
              },
              {
                "term": "any hiring outcome of any kind;"
              },
              {
                "term": "that AI Output is error-free or fits a particular position;"
              },
              {
                "term": "that specific templates will be available forever."
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "Beta features. Some features may be marked beta. Beta features can change or stop without long notice, and we’ll try to warn before shutting them down permanently."
          }
        ]
      },
      {
        "number": 5,
        "id": "section-5",
        "label": "AI",
        "title": "AI and AI Output",
        "summary": "AI output can be wrong and isn’t professional advice. Check every result before use.",
        "blocks": [
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "AI Output is generated automatically and can be wrong, including invented experience, numbers, or certifications. You must check and edit it before use."
              },
              {
                "term": "AI Output isn’t legal, tax, immigration, or professional career advice. For important decisions, consult a competent human."
              },
              {
                "term": "We don’t use AI results to make automated decisions with legal impact on you, such as denying access or setting employability scores."
              },
              {
                "term": "You must not rely on CleverCV as the single source of truth about your life history. The data you enter must be provable if a recruiter asks."
              },
              {
                "term": "We may limit the number of AI requests per account to keep the service stable and prevent abuse."
              }
            ]
          }
        ]
      },
      {
        "number": 6,
        "id": "section-6",
        "label": "Subscription",
        "title": "Subscriptions, payments, and refunds",
        "summary": "Prices shown on Google Play or the App Store. Cancellation through the store. Your rights under Indonesian law still apply.",
        "blocks": [
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "Price",
                "detail": "Job Hunter Pass prices are shown on the App Store before purchase, in the currency of your account. We don’t set or charge payments directly."
              },
              {
                "term": "Billing",
                "detail": "Payments are processed by Google Play or the Apple App Store under their terms. Recurring subscriptions auto-renew until you cancel through the App Store, by the store’s deadline (usually 24 hours before the next period)."
              },
              {
                "term": "Cancellation",
                "detail": "You can cancel anytime through the subscription settings on the App Store. Cancellation stops the next renewal; access continues until the end of the paid period."
              },
              {
                "term": "Refunds",
                "detail": "Refund requests go through the App Store under their policy. Your rights under Indonesian law still apply and aren’t reduced by these terms, including the right to goods or services that don’t match what was promised."
              },
              {
                "term": "Price changes",
                "detail": "We may change prices for the next period. Changes don’t apply retroactively and will be shown on the App Store before you pay."
              },
              {
                "term": "Deleting an account with an active subscription",
                "detail": "Deleting your account removes access to the remainder of the paid period. The app will warn you before continuing. Refunds follow App Store policy and applicable law."
              }
            ]
          }
        ]
      },
      {
        "number": 7,
        "id": "section-7",
        "label": "Your Content",
        "title": "Your Content",
        "summary": "You still own your CV content. We only process it to run the service.",
        "blocks": [
          {
            "type": "paragraph",
            "text": "You keep ownership of Your Content. We don’t claim ownership of CV content, work history, or files you upload."
          },
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "Limited license",
                "detail": "You grant us a non-exclusive license to store, copy, transmit to processing providers, and display Your Content solely to run the Service. The license ends when you delete the content or your account, except copies we must keep by law."
              },
              {
                "term": "Rights warranty",
                "detail": "You declare that you have the rights to Your Content and that entering it doesn’t violate others’ rights. Don’t upload CVs, transcripts, or other people’s personal data without their permission."
              },
              {
                "term": "Usage limits",
                "detail": "We don’t use your CV content to train public AI models and we don’t sell it."
              },
              {
                "term": "Storage",
                "detail": "You’re responsible for keeping copies of important CVs. We’re not a backup service and don’t guarantee recovery of data you’ve deleted."
              }
            ]
          }
        ]
      },
      {
        "number": 8,
        "id": "section-8",
        "label": "Prohibited use",
        "title": "Prohibited use",
        "summary": "Fake data, reverse engineering, scraping, and other abuse can lead to account suspension.",
        "blocks": [
          {
            "type": "paragraph",
            "text": "You must not:"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "break the law, including the ITE Law and the PDP Law;"
              },
              {
                "term": "create CVs or documents with fake data, fake diplomas, or someone else’s identity;"
              },
              {
                "term": "upload other people’s personal data without their consent;"
              },
              {
                "term": "copy, sell, or resublicense the Service or our templates;"
              },
              {
                "term": "reverse engineer, access source code, or try to bypass paid restrictions;"
              },
              {
                "term": "automate excessive access, scrape data in bulk, or overload the servers;"
              },
              {
                "term": "upload malware or malicious code;"
              },
              {
                "term": "use the Service for spam, fraud, or impersonation;"
              },
              {
                "term": "disrupt the security or integrity of the Service."
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "Violations can lead to account suspension or termination per section 10."
          }
        ]
      },
      {
        "number": 9,
        "id": "section-9",
        "label": "Intellectual property",
        "title": "Intellectual property",
        "summary": "The app, templates, and mascot belong to Clever Labs. Feedback you send is used to improve the service.",
        "blocks": [
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "The app, code, interface design, mascot, illustrations, and CV templates belong to Clever Labs and are protected by law."
              },
              {
                "term": "We grant you a limited, non-transferable, non-exclusive license to use the Service under these terms. The license ends when your account is closed."
              },
              {
                "term": "You must not use our brand or logo without written permission."
              },
              {
                "term": "Feedback. If you send suggestions or reports, you allow us to use them to improve the Service without payment. We won’t publish your identity without permission."
              }
            ]
          }
        ]
      },
      {
        "number": 10,
        "id": "section-10",
        "label": "Account suspension",
        "title": "Suspension, termination, and account deletion",
        "summary": "You can delete your account anytime; suspensions come with a reason and a chance to object.",
        "blocks": [
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "You can stop anytime. Delete your account through the profile menu in the app, or request it through the contact below. Deletion follows the Privacy Policy."
              },
              {
                "term": "We may suspend an Account if there are indications of serious violations, fraud, security threats, or legal obligations. Unless urgent or legally required, we will: tell you the reason for suspension; give you a reasonable chance to fix it; explain how to object."
              },
              {
                "term": "Service termination. If we shut down the Service entirely, we’ll notify you at most 30 days in advance and, where possible, help you export your CV. Rights to remaining paid periods are settled under applicable law."
              },
              {
                "term": "We don’t delete an Account just because you filed a complaint or asked for your privacy rights."
              }
            ]
          }
        ]
      },
      {
        "number": 11,
        "id": "section-11",
        "label": "Limitation of liability",
        "title": "Limitation of liability",
        "summary": "The service is provided as is, but we don’t limit liability for gross negligence or consumer rights.",
        "blocks": [
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "The Service is provided as is. To the extent allowed by law, we don’t guarantee that the Service will always be available, error-free, or fit particular needs."
              },
              {
                "term": "We aren’t responsible for recruiters’ decisions, selection outcomes, or losses arising from CV content you created or approved."
              },
              {
                "term": "What we don’t limit. Nothing in these terms limits our liability for: losses arising from our intent or gross negligence; death or bodily injury; fraud; consumer rights that can’t be excluded under Law No. 8 of 1999."
              },
              {
                "term": "If we fail to run the Service as agreed, we’re liable for direct losses that are reasonable and provable, to the extent allowed by law."
              },
              {
                "term": "You’re responsible for losses arising from data you provided that violates others’ rights or from unlawful use of the Service."
              }
            ]
          }
        ]
      },
      {
        "number": 12,
        "id": "section-12",
        "label": "Governing law",
        "title": "Governing law and dispute resolution",
        "summary": "Governed by Indonesian law — 30 days of deliberation first, then BPSK or the courts.",
        "blocks": [
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "These terms are governed by the law of the Republic of Indonesia."
              },
              {
                "term": "Before going to court, we ask you to contact us first at cvfast-contact@gmail.com so the dispute can be settled by deliberation within 30 days."
              },
              {
                "term": "If no agreement is reached, you can use consumer dispute resolution mechanisms, including the Consumer Dispute Resolution Body (BPSK) or the competent courts in Indonesia, per your rights as a consumer."
              },
              {
                "term": "Language. The Indonesian version is the binding version. Translations, if available, are for convenience only."
              },
              {
                "term": "Severability. If one provision is held invalid, the others remain in force."
              },
              {
                "term": "Changes to terms. We may update these terms. Material changes are announced at most 14 days before taking effect. Continuing to use means you accept the new version; if you disagree, you can stop and delete your account."
              }
            ]
          }
        ]
      },
      {
        "number": 13,
        "id": "section-13",
        "label": "Contact",
        "title": "Contact",
        "summary": "Clever Labs — cvfast-contact@gmail.com. Use a clear email subject so it reaches the right person.",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Clever Labs — the operator of CleverCV"
          },
          {
            "type": "paragraph",
            "text": "Email: cvfast-contact@gmail.com"
          },
          {
            "type": "paragraph",
            "text": "For legal questions, privacy, or objections to account suspension, use a clear email subject so your request quickly reaches the right person."
          },
          {
            "type": "subheading",
            "text": "Legal references"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Law No. 8 of 1999 on Consumer Protection, especially Article 18 on standard clauses"
              },
              {
                "term": "Law No. 27 of 2022 on Personal Data Protection"
              },
              {
                "term": "Law No. 1 of 2024 on the Second Amendment to the ITE Law"
              },
              {
                "term": "Indonesian Civil Code, Articles 1320 and 1338 on contract validity and binding force"
              }
            ]
          }
        ]
      }
    ]
  }
};
