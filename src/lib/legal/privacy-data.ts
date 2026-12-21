// Full reader text from Flutter app_id.arb and app_en.arb in legal_doc_data.dart order.
import type {ReaderDocument} from "./reader";
export const privacyDocuments:Record<"id"|"en", ReaderDocument> = {
  "id": {
    "locale": "id",
    "pageTitle": "Kebijakan Privasi CleverCV",
    "versionLine": "Versi 1.0  ·  Berlaku 1 November 2026",
    "sectionWord": "Bagian",
    "sections": [
      {
        "id": "section-1",
        "number": 1,
        "label": "Ringkasan",
        "title": "Ringkasan dalam 30 detik",
        "blocks": [
          {
            "type": "paragraph",
            "text": "CleverCV membantu kamu menyusun dan menyesuaikan CV dengan bantuan AI. Agar bisa bekerja, kami perlu tahu siapa kamu, apa pengalamanmu, dan CV seperti apa yang kamu inginkan."
          },
          {
            "type": "paragraph",
            "text": "Yang kami lakukan: memakai data itu untuk membuat, menyimpan, dan mengekspor CV-mu; memproses pembayaran; menjaga layanan tetap aman; dan memahami bagian mana yang perlu diperbaiki."
          },
          {
            "type": "paragraph",
            "text": "Yang tidak kami lakukan: kami tidak menjual data pribadimu, tidak memakai isi CV-mu untuk melatih model AI publik, dan tidak mengirim CV-mu ke perusahaan atau perekrut mana pun. Kamu yang memutuskan kapan dan ke mana CV dikirim."
          },
          {
            "type": "paragraph",
            "text": "Kami memproses data berdasarkan UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (“UU PDP”), dan menyiapkan praktik kami agar selaras dengan Peraturan Pemerintah No. 33 Tahun 2026 yang mulai berlaku 16 Januari 2027."
          }
        ]
      },
      {
        "id": "section-2",
        "number": 2,
        "label": "Kendali data",
        "title": "Siapa yang mengendalikan data kamu",
        "blocks": [
          {
            "type": "paragraph",
            "text": "CleverCV dioperasikan oleh Clever Labs (“kami”). Dalam UU PDP, kami berperan sebagai Pengendali Data Pribadi: pihak yang menentukan tujuan dan cara pemrosesan data."
          },
          {
            "type": "paragraph",
            "text": "Kontak untuk semua urusan privasi:\nEmail: cvfast-contact@gmail.com\nSubjek email yang disarankan: “Privasi CleverCV — [jenis permintaan]”"
          },
          {
            "type": "paragraph",
            "text": "Permintaan hak, pertanyaan, dan laporan insiden ditangani oleh tim privasi kami melalui alamat tersebut. Kami tidak memungut biaya untuk permintaan yang wajar."
          },
          {
            "type": "paragraph",
            "text": "Batas yang perlu kamu tahu: saat dokumen ini diterbitkan, Clever Labs belum mencantumkan alamat badan usaha dan nomor registrasi penyelenggara sistem elektronik di halaman ini. Kami menandainya sebagai hal yang harus dilengkapi sebelum publikasi produksi dan tidak mengarangnya di sini."
          }
        ]
      },
      {
        "id": "section-3",
        "number": 3,
        "label": "Data yang dikumpulkan",
        "title": "Data apa yang kami kumpulkan",
        "blocks": [
          {
            "type": "subheading",
            "text": "3.1  Data yang kamu berikan langsung"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Identitas akun",
                "detail": "nama, alamat email, nomor telepon (jika kamu mengisi), dan foto profil."
              },
              {
                "term": "Data profil CV",
                "detail": "tanggal lahir, jenis kelamin, alamat/kota, ringkasan diri, pengalaman kerja, pendidikan, sertifikasi, keterampilan, bahasa, dan prestasi."
              },
              {
                "term": "Data akademik",
                "detail": "IPK, nilai mata kuliah, dan transkrip atau Kartu Hasil Studi (KHS) yang kamu unggah."
              },
              {
                "term": "Isi CV dan lowongan",
                "detail": "teks CV yang kamu tulis atau impor, deskripsi lowongan yang kamu tempel, dan hasil yang dihasilkan AI."
              },
              {
                "term": "Umpan balik",
                "detail": "jenis masukan, alamat kontak, dan isi pesan yang kamu kirim."
              },
              {
                "term": "Suara",
                "detail": "audio sementara saat kamu memakai fitur dikte. Audio diproses untuk diubah menjadi teks dan tidak kami simpan sebagai rekaman."
              }
            ]
          },
          {
            "type": "subheading",
            "text": "3.2  Data yang terbentuk saat kamu memakai aplikasi"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Perangkat",
                "detail": "pengenal perangkat yang dibuat aplikasi (bukan IMEI atau nomor seri), model perangkat, versi sistem operasi, dan versi aplikasi."
              },
              {
                "term": "Aktivitas",
                "detail": "layar yang dibuka, langkah onboarding yang dilihat, interaksi dengan penawaran langganan, dan ekspor CV."
              },
              {
                "term": "Perkiraan lokasi",
                "detail": "kota dan negara yang diperkirakan dari alamat IP. Kami tidak meminta izin lokasi presisi (GPS)."
              },
              {
                "term": "Notifikasi",
                "detail": "token perangkat untuk mengirim pemberitahuan."
              },
              {
                "term": "Pembelian",
                "detail": "produk yang dibeli, status langganan, dan riwayat transaksi. Nomor kartu dan data pembayaran penuh tidak pernah sampai ke kami; pembayaran diproses oleh Google Play atau App Store."
              }
            ]
          },
          {
            "type": "subheading",
            "text": "3.3  Data yang kami terima dari pihak lain"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Google",
                "detail": "alamat email, nama, foto profil, dan pengenal akun saat kamu masuk dengan Google."
              },
              {
                "term": "Google Play / App Store",
                "detail": "konfirmasi pembelian dan status pengembalian dana."
              },
              {
                "term": "RevenueCat",
                "detail": "status hak akses langganan yang tersinkron dari toko aplikasi."
              }
            ]
          },
          {
            "type": "subheading",
            "text": "3.4  Data yang tidak kami ambil"
          },
          {
            "type": "paragraph",
            "text": "Kami tidak mengakses kontak, SMS, kalender, riwayat panggilan, file di perangkat selain yang kamu pilih sendiri, atau lokasi GPS presisi. Mikrofon hanya aktif selama kamu menekan tombol dikte."
          }
        ]
      },
      {
        "id": "section-4",
        "number": 4,
        "label": "Dasar hukum",
        "title": "Mengapa kami memproses data kamu",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Setiap pemrosesan punya dasar hukum menurut Pasal 20 UU PDP. Ringkasnya:"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Membuat akun dan menyediakan layanan CV",
                "detail": "Dasar hukum: pelaksanaan perjanjian."
              },
              {
                "term": "Menyimpan draf dan riwayat CV",
                "detail": "Dasar hukum: pelaksanaan perjanjian."
              },
              {
                "term": "Menghasilkan dan menyunting CV dengan AI",
                "detail": "Dasar hukum: pelaksanaan perjanjian, dan persetujuan untuk data pribadi spesifik."
              },
              {
                "term": "Memproses pembayaran dan kewajiban pajak",
                "detail": "Dasar hukum: pelaksanaan perjanjian dan kewajiban hukum."
              },
              {
                "term": "Menjaga keamanan, mendeteksi penyalahgunaan, memperbaiki kesalahan",
                "detail": "Dasar hukum: kepentingan sah."
              },
              {
                "term": "Analitik produk untuk memperbaiki aplikasi",
                "detail": "Dasar hukum: kepentingan sah, dengan hak menolak."
              },
              {
                "term": "Iklan berhadiah",
                "detail": "Dasar hukum: persetujuan."
              },
              {
                "term": "Notifikasi push",
                "detail": "Dasar hukum: persetujuan, dapat dimatikan kapan saja."
              },
              {
                "term": "Menanggapi permintaan hukum yang sah",
                "detail": "Dasar hukum: kewajiban hukum."
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "Data pribadi spesifik. Tanggal lahir, jenis kelamin, foto, nilai akademik, dan riwayat karier dapat tergolong data pribadi yang bersifat spesifik menurut UU PDP. Untuk data seperti ini kami mengandalkan persetujuanmu yang diberikan saat kamu mengisi formulir, dan kamu dapat menariknya kapan saja. Menarik persetujuan tidak membatalkan pemrosesan yang sudah dilakukan, tetapi kami akan berhenti memproses data tersebut untuk tujuan yang kamu tolak."
          },
          {
            "type": "paragraph",
            "text": "Menolak atau menarik persetujuan. Kalau kamu menolak pemrosesan yang menjadi syarat layanan, sebagian fitur tidak bisa dipakai — misalnya kami tidak bisa membuat CV tanpa data pengalamanmu. Kami akan menjelaskan konsekuensinya saat kamu meminta."
          }
        ]
      },
      {
        "id": "section-5",
        "number": 5,
        "label": "AI",
        "title": "AI, dan apa yang terjadi pada tulisanmu",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Kami memakai Vertex AI dari Google Cloud (model Gemini) untuk menyusun CV, menyesuaikan CV dengan lowongan, dan mengekstrak informasi dari CV atau KHS."
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Yang dikirim ke model",
                "detail": "data profil yang relevan dengan permintaan, termasuk nama, alamat email, nomor telepon, tanggal lahir, jenis kelamin, tautan foto profil, riwayat pendidikan dan pekerjaan, teks CV, serta deskripsi lowongan."
              },
              {
                "term": "Konsekuensinya",
                "detail": "data pribadi spesifik bisa ikut terkirim. Saat ini kami belum memisahkan nama dan kontak secara otomatis sebelum mengirim permintaan ke model. Kami mencantumkan ini secara terbuka karena kamu berhak tahu, bukan karena kami menganggapnya ideal."
              },
              {
                "term": "Pelatihan model",
                "detail": "berdasarkan ketentuan Google Cloud untuk Vertex AI, konten yang kami kirim tidak dipakai untuk melatih model AI publik."
              },
              {
                "term": "Pencarian Google",
                "detail": "sebagian permintaan memakai fitur Google Search untuk mengambil konteks lowongan. Kueri turunan dari permintaanmu dapat dikirim ke Google Search dan dicatat dalam log hingga 3 hari. Fitur ini tidak dapat kami matikan per permintaan."
              },
              {
                "term": "Cache",
                "detail": "hasil AI disimpan sementara paling lama 24 jam agar permintaan berulang tidak diproses ulang dari awal."
              },
              {
                "term": "Keputusan otomatis",
                "detail": "kami tidak memakai hasil AI untuk mengambil keputusan otomatis yang berdampak hukum atau signifikan terhadapmu, seperti menolak lamaran kerja. Semua hasil AI adalah saran yang harus kamu periksa."
              },
              {
                "term": "Kesalahan AI",
                "detail": "model bahasa bisa menghasilkan informasi yang keliru, termasuk mengarang pengalaman atau angka. Kamu bertanggung jawab memeriksa CV sebelum mengirimkannya ke perekrut."
              }
            ]
          }
        ]
      },
      {
        "id": "section-6",
        "number": 6,
        "label": "Pihak ketiga",
        "title": "Siapa lagi yang memproses data kamu",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Kami memakai penyedia layanan yang memproses data atas nama kami (prosesor). Mereka hanya boleh memproses data sesuai instruksi kami dan tidak boleh memakainya untuk tujuan sendiri."
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Google Firebase (Authentication, Firestore, Cloud Storage, Cloud Messaging)",
                "detail": "Untuk apa: akun, basis data, berkas CV, notifikasi.\nData utama: identitas, profil, CV, token perangkat."
              },
              {
                "term": "Google Cloud Vertex AI",
                "detail": "Untuk apa: pembuatan dan penyuntingan CV.\nData utama: profil, teks CV, deskripsi lowongan."
              },
              {
                "term": "Google Cloud Storage",
                "detail": "Untuk apa: menyimpan foto profil dan berkas CV.\nData utama: foto, berkas PDF."
              },
              {
                "term": "PostHog",
                "detail": "Untuk apa: analitik penggunaan.\nData utama: peristiwa layar, perangkat, judul lowongan yang dicari."
              },
              {
                "term": "RevenueCat",
                "detail": "Untuk apa: mengelola status langganan.\nData utama: pengenal pengguna, produk, status pembelian."
              },
              {
                "term": "Google AdMob",
                "detail": "Untuk apa: iklan berhadiah di versi gratis.\nData utama: pengenal iklan, interaksi iklan."
              },
              {
                "term": "Google ML Kit",
                "detail": "Untuk apa: membaca teks dari gambar CV/KHS.\nData utama: gambar diproses di perangkat, tidak dikirim ke Google."
              },
              {
                "term": "ipapi.co (Kloudend, Inc.)",
                "detail": "Untuk apa: memperkirakan kota/negara dari IP.\nData utama: alamat IP."
              },
              {
                "term": "Google Sheets",
                "detail": "Untuk apa: menerima umpan balik yang kamu kirim.\nData utama: jenis masukan, kontak, isi pesan."
              },
              {
                "term": "Pengenal suara sistem (Google/Apple)",
                "detail": "Untuk apa: mengubah ucapan menjadi teks.\nData utama: audio sementara."
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "Yang tidak kami lakukan: kami tidak menjual data pribadi, tidak membagikan isi CV ke jaringan perekrut, dan tidak mengizinkan penyedia iklan membaca isi CV-mu."
          },
          {
            "type": "paragraph",
            "text": "Tautan pihak ketiga. Aplikasi dapat membuka tautan ke situs lain, misalnya situs lowongan atau kebijakan toko aplikasi. Situs tersebut punya kebijakan privasi sendiri yang tidak kami kendalikan."
          }
        ]
      },
      {
        "id": "section-7",
        "number": 7,
        "label": "Transfer internasional",
        "title": "Data yang keluar dari Indonesia",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Sebagian besar data disimpan dan diproses di Amerika Serikat dan wilayah lain tempat Google Cloud, PostHog, RevenueCat, dan AdMob beroperasi."
          },
          {
            "type": "paragraph",
            "text": "Dasar transfer mengikuti Pasal 56 UU PDP: kami memastikan penerima terikat perjanjian pemrosesan data yang memberi tingkat pelindungan setara, termasuk klausul kontraktual standar Uni Eropa (SCC) untuk pengguna di EEA dan UK."
          },
          {
            "type": "paragraph",
            "text": "Risiko yang jujur: hukum negara lain dapat meminta akses data. Kami memilih penyedia yang menolak permintaan tanpa dasar hukum yang sah dan mempublikasikan laporan transparansi, tetapi kami tidak bisa menjanjikan bahwa permintaan tersebut tidak akan pernah terjadi."
          },
          {
            "type": "paragraph",
            "text": "Kamu dapat meminta informasi lebih lanjut tentang pengamanan transfer melalui kontak privasi."
          }
        ]
      },
      {
        "id": "section-8",
        "number": 8,
        "label": "Retensi",
        "title": "Berapa lama kami menyimpannya",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Akun dan profil",
                "detail": "Selama akun aktif, dihapus saat akun dihapus."
              },
              {
                "term": "CV tersimpan dan draf di server",
                "detail": "Sampai kamu hapus sendiri atau akun dihapus."
              },
              {
                "term": "Berkas CV dan foto di penyimpanan objek",
                "detail": "Sampai kamu hapus sendiri atau akun dihapus."
              },
              {
                "term": "Cache hasil AI",
                "detail": "Maksimal 24 jam."
              },
              {
                "term": "Catatan status pemrosesan",
                "detail": "Maksimal 30 hari."
              },
              {
                "term": "Log server",
                "detail": "Maksimal 30 hari."
              },
              {
                "term": "Data analitik",
                "detail": "Maksimal 12 bulan."
              },
              {
                "term": "Umpan balik yang kamu kirim",
                "detail": "Maksimal 24 bulan."
              },
              {
                "term": "Data transaksi dan pajak",
                "detail": "10 tahun, sesuai kewajiban hukum."
              },
              {
                "term": "Data iklan dan langganan di sisi penyedia",
                "detail": "Mengikuti kebijakan penyedia masing-masing."
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "Setelah masa simpan berakhir, kami menghapus atau memusnahkan data dan memberitahukannya kepadamu sesuai Pasal 45 UU PDP."
          },
          {
            "type": "callout",
            "title": "Yang masih perlu diperbaiki",
            "text": "Draf yang tersimpan di server dan catatan penggunaan perangkat belum selalu ikut terhapus saat akun dihapus. Kami mencantumkan ini di matriks kepatuhan internal sebagai pekerjaan yang harus selesai sebelum rilis, dan tidak mengklaim sebaliknya di sini."
          }
        ]
      },
      {
        "id": "section-9",
        "number": 9,
        "label": "Hak pengguna",
        "title": "Hak kamu",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Sebagai Subjek Data Pribadi, kamu berhak:"
          },
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "Mendapat informasi tentang identitas kami, tujuan pemrosesan, dan pihak yang menerima data."
              },
              {
                "term": "Mengakses dan mendapat salinan data pribadimu."
              },
              {
                "term": "Memperbaiki data yang tidak akurat — kami tindak lanjuti paling lambat 3 × 24 jam sejak permintaan diterima."
              },
              {
                "term": "Menghapus data dan berhenti berlangganan pemrosesan."
              },
              {
                "term": "Menarik persetujuan kapan saja."
              },
              {
                "term": "Membatasi atau menolak pemrosesan tertentu."
              },
              {
                "term": "Memindahkan data yang kamu berikan dalam format yang dapat dibaca mesin."
              },
              {
                "term": "Mengajukan keberatan atas pemrosesan berbasis kepentingan sah."
              },
              {
                "term": "Mengadu ke lembaga pengawas pelindungan data pribadi di Indonesia, saat ini Kementerian Komunikasi dan Digital (Komdigi)."
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "Cara meminta: kirim email ke cvfast-contact@gmail.com dengan subjek “Privasi CleverCV — [jenis permintaan]”. Kami akan meminta bukti identitas secukupnya untuk memastikan data tidak diberikan kepada orang yang salah."
          },
          {
            "type": "paragraph",
            "text": "Waktu tanggapan: 3 × 24 jam untuk perbaikan data, dan paling lambat 14 hari kerja untuk permintaan lain. Kalau kami butuh waktu lebih, kami akan memberi tahu alasannya."
          },
          {
            "type": "paragraph",
            "text": "Pengguna di EEA dan UK. Kamu juga berhak berdasarkan GDPR dan UK GDPR untuk mengakses, memperbaiki, menghapus, membatasi, memindahkan data, menolak pemrosesan, dan mengajukan keluhan ke otoritas pelindungan data di negara tempatmu tinggal. Kami menanggapi permintaan GDPR dalam 1 bulan. Kami tidak melakukan pengambilan keputusan otomatis yang berdampak signifikan terhadapmu."
          }
        ]
      },
      {
        "id": "section-10",
        "number": 10,
        "label": "Keamanan",
        "title": "Bagaimana kami menjaga keamanan",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Data berpindah melalui koneksi terenkripsi (TLS)."
              },
              {
                "term": "Data disimpan pada layanan yang mengenkripsi penyimpanan saat istirahat (encryption at rest)."
              },
              {
                "term": "Akses ke basis data dibatasi melalui aturan keamanan Firebase dan otentikasi server."
              },
              {
                "term": "Hanya personel yang membutuhkan akses yang dapat membuka data produksi."
              },
              {
                "term": "Kami mencatat aktivitas sistem untuk mendeteksi penyalahgunaan."
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "Kalau terjadi kegagalan pelindungan data, kami akan memberi tahu kamu dan lembaga pengawas secara tertulis paling lambat 3 × 24 jam sejak diketahui, sesuai Pasal 46 UU PDP, dan menjelaskan data apa yang terdampak serta langkah yang bisa kamu ambil."
          },
          {
            "type": "paragraph",
            "text": "Peranmu: jaga kerahasiaan kata sandi, aktifkan kunci layar perangkat, dan jangan membagikan tautan CV yang bersifat pribadi. Kalau kamu menduga akunmu diambil alih, hubungi kami segera."
          }
        ]
      },
      {
        "id": "section-11",
        "number": 11,
        "label": "Usia minimum",
        "title": "Pengguna di bawah 18 tahun",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "CleverCV ditujukan untuk pengguna berusia 13 tahun ke atas."
              },
              {
                "term": "Jika kamu berusia di bawah 18 tahun, kamu hanya boleh memakai CleverCV dengan persetujuan orang tua atau wali, sesuai Pasal 25 UU PDP. Persetujuan itu mencakup pemrosesan data pribadi spesifik seperti tanggal lahir, foto, dan nilai akademik."
              },
              {
                "term": "Anak di bawah 13 tahun tidak boleh memakai layanan ini."
              },
              {
                "term": "Di Uni Eropa, batas usia persetujuan digital adalah 16 tahun, kecuali hukum negara anggota menetapkannya lebih rendah, tidak kurang dari 13 tahun."
              },
              {
                "term": "Jika kami mengetahui bahwa data anak di bawah 13 tahun dikumpulkan tanpa dasar yang sah, kami akan menghapusnya."
              }
            ]
          },
          {
            "type": "callout",
            "title": "Yang perlu diperbaiki",
            "text": "Aplikasi belum memiliki gerbang verifikasi usia. Kami mencantumkannya sebagai penghalang rilis, bukan sebagai kontrol yang sudah berjalan."
          }
        ]
      },
      {
        "id": "section-12",
        "number": 12,
        "label": "Versi dokumen",
        "title": "Perubahan, versi, dan kontak",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Setiap versi punya nomor dan tanggal berlaku. Versi saat ini: 1.0, berlaku 1 November 2026."
              },
              {
                "term": "Perubahan material akan diberitahukan di aplikasi paling lambat 14 hari sebelum berlaku, kecuali perubahan yang diwajibkan hukum."
              },
              {
                "term": "Versi lama dapat diminta melalui kontak privasi."
              },
              {
                "term": "Melanjutkan penggunaan setelah tanggal berlaku berarti kamu menerima versi terbaru. Kalau kamu tidak setuju, kamu dapat berhenti memakai layanan dan menghapus akun."
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "Kontak: cvfast-contact@gmail.com"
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
                "term": "UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi — peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
              },
              {
                "term": "PP No. 33 Tahun 2026 tentang Peraturan Pelaksanaan UU PDP — berlaku 16 Januari 2027"
              },
              {
                "term": "UU No. 1 Tahun 2024 tentang Perubahan Kedua UU ITE — peraturan.bpk.go.id/Details/274494"
              },
              {
                "term": "UU No. 8 Tahun 1999 tentang Perlindungan Konsumen, Pasal 18"
              }
            ]
          }
        ]
      }
    ]
  },
  "en": {
    "locale": "en",
    "pageTitle": "Privacy Policy CleverCV",
    "versionLine": "Version 1.0  ·  Effective November 1, 2026",
    "sectionWord": "Section",
    "sections": [
      {
        "id": "section-1",
        "number": 1,
        "label": "Summary",
        "title": "The 30-second summary",
        "blocks": [
          {
            "type": "paragraph",
            "text": "CleverCV helps you write and tailor your CV with AI. To do that, we need to know who you are, what your experience is, and what kind of CV you want."
          },
          {
            "type": "paragraph",
            "text": "What we do: use that data to create, store, and export your CV; process payments; keep the service safe; and understand which parts need improvement."
          },
          {
            "type": "paragraph",
            "text": "What we don’t do: we don’t sell your personal data, don’t use your CV content to train public AI models, and don’t send your CV to any company or recruiter. You decide when and where your CV is sent."
          },
          {
            "type": "paragraph",
            "text": "We process data under Law No. 27 of 2022 on Personal Data Protection (“UU PDP”), and we are preparing our practices to align with Government Regulation No. 33 of 2026, effective January 16, 2027."
          }
        ]
      },
      {
        "id": "section-2",
        "number": 2,
        "label": "Data control",
        "title": "Who controls your data",
        "blocks": [
          {
            "type": "paragraph",
            "text": "CleverCV is operated by Clever Labs (“we”). Under the PDP Law we act as the Personal Data Controller: the party that decides the purposes and means of processing."
          },
          {
            "type": "paragraph",
            "text": "Contact for all privacy matters:\nEmail: cvfast-contact@gmail.com\nSuggested email subject: “CleverCV Privacy — [type of request]”"
          },
          {
            "type": "paragraph",
            "text": "Rights requests, questions, and incident reports are handled by our privacy team through that address. We don’t charge for reasonable requests."
          },
          {
            "type": "paragraph",
            "text": "A limit you should know: at the time this document was published, Clever Labs had not yet listed its business address and electronic system operator registration number on this page. We flag it as something to complete before production release rather than inventing it here."
          }
        ]
      },
      {
        "id": "section-3",
        "number": 3,
        "label": "Data we collect",
        "title": "What data we collect",
        "blocks": [
          {
            "type": "subheading",
            "text": "3.1  Data you give us directly"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Account identity",
                "detail": "name, email address, phone number (if you fill it in), and profile photo."
              },
              {
                "term": "CV profile data",
                "detail": "date of birth, gender, address/city, self summary, work experience, education, certifications, skills, languages, and achievements."
              },
              {
                "term": "Academic data",
                "detail": "GPA, course grades, and transcripts or Study Result Cards (KHS) you upload."
              },
              {
                "term": "CV and job content",
                "detail": "the CV text you write or import, the job description you paste, and AI-generated results."
              },
              {
                "term": "Feedback",
                "detail": "the type of input, contact address, and message content you send."
              },
              {
                "term": "Voice",
                "detail": "temporary audio while you use the dictate feature. Audio is processed into text and is not stored as a recording."
              }
            ]
          },
          {
            "type": "subheading",
            "text": "3.2  Data created while you use the app"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Device",
                "detail": "the app-generated device identifier (not IMEI or serial number), device model, OS version, and app version."
              },
              {
                "term": "Activity",
                "detail": "screens opened, onboarding steps viewed, interactions with subscription offers, and CV exports."
              },
              {
                "term": "Approximate location",
                "detail": "city and country estimated from your IP address. We don’t request precise (GPS) location permission."
              },
              {
                "term": "Notifications",
                "detail": "the device token used to deliver notifications."
              },
              {
                "term": "Purchases",
                "detail": "products purchased, subscription status, and transaction history. Card numbers and full payment data never reach us; payments are processed by Google Play or the App Store."
              }
            ]
          },
          {
            "type": "subheading",
            "text": "3.3  Data we receive from others"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Google",
                "detail": "email address, name, profile photo, and account identifier when you sign in with Google."
              },
              {
                "term": "Google Play / App Store",
                "detail": "purchase confirmations and refund status."
              },
              {
                "term": "RevenueCat",
                "detail": "subscription entitlement status synced from the app store."
              }
            ]
          },
          {
            "type": "subheading",
            "text": "3.4  Data we don’t take"
          },
          {
            "type": "paragraph",
            "text": "We don’t access contacts, SMS, calendar, call history, files on your device other than the ones you pick yourself, or precise GPS location. The microphone is only active while you hold the dictate button."
          }
        ]
      },
      {
        "id": "section-4",
        "number": 4,
        "label": "Legal basis",
        "title": "Why we process your data",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Every processing has a legal basis under Article 20 of the PDP Law. In short:"
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Creating an account and providing the CV service",
                "detail": "Legal basis: contract performance."
              },
              {
                "term": "Storing drafts and CV history",
                "detail": "Legal basis: contract performance."
              },
              {
                "term": "Generating and editing CVs with AI",
                "detail": "Legal basis: contract performance, and consent for specific personal data."
              },
              {
                "term": "Processing payments and tax obligations",
                "detail": "Legal basis: contract performance and legal obligation."
              },
              {
                "term": "Keeping the service secure, detecting abuse, fixing errors",
                "detail": "Legal basis: legitimate interest."
              },
              {
                "term": "Product analytics to improve the app",
                "detail": "Legal basis: legitimate interest, with the right to object."
              },
              {
                "term": "Reward ads",
                "detail": "Legal basis: consent."
              },
              {
                "term": "Push notifications",
                "detail": "Legal basis: consent, can be turned off anytime."
              },
              {
                "term": "Responding to lawful requests",
                "detail": "Legal basis: legal obligation."
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "Specific personal data. Date of birth, gender, photos, academic grades, and career history may qualify as specific personal data under the PDP Law. For such data we rely on the consent you give when filling in forms, and you can withdraw it anytime. Withdrawing consent doesn’t undo processing already carried out, but we will stop processing that data for the purposes you rejected."
          },
          {
            "type": "paragraph",
            "text": "Rejecting or withdrawing consent. If you refuse processing that is required for the service, some features can’t be used — for example we can’t build a CV without your experience data. We’ll explain the consequences when you ask."
          }
        ]
      },
      {
        "id": "section-5",
        "number": 5,
        "label": "AI",
        "title": "AI, and what happens to your writing",
        "blocks": [
          {
            "type": "paragraph",
            "text": "We use Vertex AI from Google Cloud (Gemini models) to build CVs, tailor CVs to job openings, and extract information from CVs or KHS."
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "What is sent to the model",
                "detail": "the profile data relevant to the request, including name, email address, phone number, date of birth, gender, profile photo link, education and work history, CV text, and the job description."
              },
              {
                "term": "The consequence",
                "detail": "specific personal data can be included. We don’t yet automatically split out name and contact details before sending a request to the model. We state this openly because you have the right to know, not because we consider it ideal."
              },
              {
                "term": "Model training",
                "detail": "under Google Cloud’s Vertex AI terms, the content we send isn’t used to train public AI models."
              },
              {
                "term": "Google Search",
                "detail": "some requests use Google Search to fetch job context. Queries derived from your request may be sent to Google Search and logged for up to 3 days. We can’t turn this off per request."
              },
              {
                "term": "Cache",
                "detail": "AI results are stored temporarily for at most 24 hours so repeated requests aren’t reprocessed from scratch."
              },
              {
                "term": "Automated decisions",
                "detail": "we don’t use AI results to make automated decisions with legal or significant impact on you, such as rejecting job applications. All AI output is advice you must review."
              },
              {
                "term": "AI errors",
                "detail": "language models can produce incorrect information, including invented experience or numbers. You are responsible for checking your CV before sending it to recruiters."
              }
            ]
          }
        ]
      },
      {
        "id": "section-6",
        "number": 6,
        "label": "Third parties",
        "title": "Who else processes your data",
        "blocks": [
          {
            "type": "paragraph",
            "text": "We use service providers that process data on our behalf (processors). They may only process data per our instructions and may not use it for their own purposes."
          },
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Google Firebase (Authentication, Firestore, Cloud Storage, Cloud Messaging)",
                "detail": "Purpose: accounts, database, CV files, notifications.\nMain data: identity, profile, CV, device token."
              },
              {
                "term": "Google Cloud Vertex AI",
                "detail": "Purpose: CV creation and editing.\nMain data: profile, CV text, job description."
              },
              {
                "term": "Google Cloud Storage",
                "detail": "Purpose: storing profile photos and CV files.\nMain data: photos, PDF files."
              },
              {
                "term": "PostHog",
                "detail": "Purpose: usage analytics.\nMain data: screen events, device, job titles searched."
              },
              {
                "term": "RevenueCat",
                "detail": "Purpose: managing subscription status.\nMain data: user identifier, product, purchase status."
              },
              {
                "term": "Google AdMob",
                "detail": "Purpose: rewarded ads in the free version.\nMain data: advertising ID, ad interactions."
              },
              {
                "term": "Google ML Kit",
                "detail": "Purpose: reading text from CV/KHS images.\nMain data: images processed on-device, not sent to Google."
              },
              {
                "term": "ipapi.co (Kloudend, Inc.)",
                "detail": "Purpose: estimating city/country from IP.\nMain data: IP address."
              },
              {
                "term": "Google Sheets",
                "detail": "Purpose: receiving feedback you send.\nMain data: input type, contact, message content."
              },
              {
                "term": "System speech recognition (Google/Apple)",
                "detail": "Purpose: turning speech into text.\nMain data: temporary audio."
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "What we don’t do: we don’t sell personal data, don’t share CV content with recruiter networks, and don’t let ad providers read your CV content."
          },
          {
            "type": "paragraph",
            "text": "Third-party links. The app may open links to other sites, such as job boards or app store policies. Those sites have their own privacy policies that we don’t control."
          }
        ]
      },
      {
        "id": "section-7",
        "number": 7,
        "label": "International transfers",
        "title": "Data leaving Indonesia",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Most data is stored and processed in the United States and other regions where Google Cloud, PostHog, RevenueCat, and AdMob operate."
          },
          {
            "type": "paragraph",
            "text": "The transfer basis follows Article 56 of the PDP Law: we ensure recipients are bound by data processing agreements providing an equivalent level of protection, including EU Standard Contractual Clauses (SCC) for users in the EEA and UK."
          },
          {
            "type": "paragraph",
            "text": "The honest risk: other countries’ laws can demand access to data. We pick providers that reject requests without a lawful basis and publish transparency reports, but we can’t promise such requests will never happen."
          },
          {
            "type": "paragraph",
            "text": "You can ask for more information about transfer safeguards through the privacy contact."
          }
        ]
      },
      {
        "id": "section-8",
        "number": 8,
        "label": "Retention",
        "title": "How long we keep it",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Account and profile",
                "detail": "While the account is active, deleted when the account is deleted."
              },
              {
                "term": "Saved CVs and server drafts",
                "detail": "Until you delete them yourself or the account is deleted."
              },
              {
                "term": "CV files and photos in object storage",
                "detail": "Until you delete them yourself or the account is deleted."
              },
              {
                "term": "AI result cache",
                "detail": "At most 24 hours."
              },
              {
                "term": "Processing status notes",
                "detail": "At most 30 days."
              },
              {
                "term": "Server logs",
                "detail": "At most 30 days."
              },
              {
                "term": "Analytics data",
                "detail": "At most 12 months."
              },
              {
                "term": "Feedback you send",
                "detail": "At most 24 months."
              },
              {
                "term": "Transaction and tax data",
                "detail": "10 years, per legal obligation."
              },
              {
                "term": "Ad and subscription data on the provider side",
                "detail": "Following each provider’s own policy."
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "When the retention period ends, we delete or destroy the data and notify you as required by Article 45 of the PDP Law."
          },
          {
            "type": "callout",
            "title": "Still needs fixing",
            "text": "Drafts stored on the server and device usage notes aren’t always deleted when an account is deleted. We list this in our internal compliance matrix as work that must be done before release, and we don’t claim otherwise here."
          }
        ]
      },
      {
        "id": "section-9",
        "number": 9,
        "label": "User rights",
        "title": "Your rights",
        "blocks": [
          {
            "type": "paragraph",
            "text": "As a Personal Data Subject, you are entitled to:"
          },
          {
            "type": "list",
            "ordered": true,
            "items": [
              {
                "term": "Information about our identity, processing purposes, and the parties receiving data."
              },
              {
                "term": "Accessing and getting a copy of your personal data."
              },
              {
                "term": "Correcting inaccurate data — we follow up within 3 × 24 hours of receiving the request."
              },
              {
                "term": "Deleting data and stopping processing."
              },
              {
                "term": "Withdrawing consent anytime."
              },
              {
                "term": "Restricting or objecting to certain processing."
              },
              {
                "term": "Porting data you provided in a machine-readable format."
              },
              {
                "term": "Objecting to processing based on legitimate interest."
              },
              {
                "term": "Complaining to Indonesia’s personal data protection authority, currently the Ministry of Communication and Digital Affairs (Komdigi)."
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "How to request: email cvfast-contact@gmail.com with the subject “CleverCV Privacy — [type of request]”. We’ll ask for enough identity proof to make sure data isn’t given to the wrong person."
          },
          {
            "type": "paragraph",
            "text": "Response time: 3 × 24 hours for data correction, and at most 14 working days for other requests. If we need more time, we’ll tell you why."
          },
          {
            "type": "paragraph",
            "text": "Users in the EEA and UK. You also have rights under the GDPR and UK GDPR to access, correct, delete, restrict, port data, object to processing, and complain to the data protection authority where you live. We respond to GDPR requests within 1 month. We don’t make automated decisions with significant impact on you."
          }
        ]
      },
      {
        "id": "section-10",
        "number": 10,
        "label": "Security",
        "title": "How we keep it secure",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Data moves over encrypted connections (TLS)."
              },
              {
                "term": "Data is stored on services that encrypt storage at rest."
              },
              {
                "term": "Database access is restricted through Firebase security rules and server authentication."
              },
              {
                "term": "Only personnel who need access can open production data."
              },
              {
                "term": "We log system activity to detect abuse."
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "If a data protection failure happens, we notify you and the supervisory authority in writing within 3 × 24 hours of becoming aware, per Article 46 of the PDP Law, explaining what data was affected and what steps you can take."
          },
          {
            "type": "paragraph",
            "text": "Your role: keep your password secret, enable your device’s screen lock, and don’t share private CV links. If you suspect your account was taken over, contact us immediately."
          }
        ]
      },
      {
        "id": "section-11",
        "number": 11,
        "label": "Minimum age",
        "title": "Users under 18",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "CleverCV is intended for users aged 13 and up."
              },
              {
                "term": "If you are under 18, you may only use CleverCV with parental or guardian consent, per Article 25 of the PDP Law. That consent covers processing of specific personal data such as date of birth, photos, and academic grades."
              },
              {
                "term": "Children under 13 may not use this service."
              },
              {
                "term": "In the EU, the digital consent age is 16, unless an EU member state sets it lower, no less than 13."
              },
              {
                "term": "If we learn that a child under 13’s data was collected without a lawful basis, we will delete it."
              }
            ]
          },
          {
            "type": "callout",
            "title": "Needs fixing",
            "text": "The app doesn’t have an age-verification gate yet. We list it as a release blocker, not as a control that’s already running."
          }
        ]
      },
      {
        "id": "section-12",
        "number": 12,
        "label": "Document versions",
        "title": "Changes, versions, and contact",
        "blocks": [
          {
            "type": "list",
            "ordered": false,
            "items": [
              {
                "term": "Every version has a number and effective date. Current version: 1.0, effective November 1, 2026."
              },
              {
                "term": "Material changes will be announced in the app at most 14 days before taking effect, except changes required by law."
              },
              {
                "term": "Old versions can be requested via the privacy contact."
              },
              {
                "term": "Continuing to use the service after the effective date means you accept the newest version. If you disagree, you can stop using the service and delete your account."
              }
            ]
          },
          {
            "type": "paragraph",
            "text": "Contact: cvfast-contact@gmail.com"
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
                "term": "Law No. 27 of 2022 on Personal Data Protection — peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
              },
              {
                "term": "Government Regulation No. 33 of 2026 on the PDP Law Implementing Regulation — effective January 16, 2027"
              },
              {
                "term": "Law No. 1 of 2024 on the Second Amendment to the ITE Law — peraturan.bpk.go.id/Details/274494"
              },
              {
                "term": "Law No. 8 of 1999 on Consumer Protection, Article 18"
              }
            ]
          }
        ]
      }
    ]
  }
};
