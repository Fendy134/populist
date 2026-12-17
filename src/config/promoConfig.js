/**
 * Konfigurasi promo Loyalty Reward POPULIST MERCH.
 * Edit teks, tanggal periode, konser tujuan, dan kuota tiket langsung di objek ini.
 */
export const PROMO_CONFIG = {
  // Pengaturan umum & navigasi
  targetPurchases: 15,
  sampleProgressCount: 3, // Contoh visual awal (3 lingkaran terisi)
  bandName: 'The Cloves and the Tobacco',
  collectionPath: '/shop?band=the-cloves-and-the-tobacco',
  whatsappNumber: '+62 895-3850-43701',

  // Jadwal, periode, dan kuota (isi placeholder [ ... ] saat promo resmi dibuka)
  concertSchedule: '[NAMA KONSER / KOTA / TANGGAL]',
  startDate: '[TANGGAL MULAI]',
  endDate: '[TANGGAL BERAKHIR]',
  claimDeadline: '[BATAS KLAIM]',
  ticketQuota: '[JUMLAH KUOTA]',

  // Konten Kartu Promo (Featured Archive kanan atas)
  card: {
    badge: 'LOYALTY REWARD • THE CLOVES AND THE TOBACCO',
    titleLine1: '15 MERCH,',
    titleLine2: '1 TIKET KONSER',
    titleLine3: 'GRATIS.',
    description:
      'Kumpulin 15 pembelian merch The Cloves and the Tobacco, tiket konsernya kami yang traktir.',
    ctaText: 'LIHAT SYARAT & KETENTUAN →',
    ticket: {
      topLabel: 'ADMIT ONE • FREE',
      mainTitleTop: 'THE CLOVES',
      mainTitleBottom: '& THE TOBACCO',
      bottomLabel: 'LIVE CONCERT',
    },
  },

  // Konten Modal Syarat & Ketentuan
  modal: {
    badge: 'SYARAT & KETENTUAN',
    title: '15 MERCH = TIKET KONSER GRATIS',
    stepsHeading: 'CARA DAPETINNYA',
    steps: [
      {
        marker: '01',
        text: 'Beli merch The Cloves and the Tobacco',
      },
      {
        marker: '15',
        text: 'Kumpulin sampai 15 pcs',
      },
      {
        marker: '🎟️',
        text: 'Klaim tiket konser gratis',
      },
    ],
    termsHeading: 'KETENTUAN',
    shopButtonText: 'BELANJA MERCH THE CLOVES →',
  },
};

/**
 * Daftar ketentuan promo bernomor yang otomatis menyisipkan jadwal, tanggal, & kuota dari PROMO_CONFIG.
 */
export function getPromoTermsList(config = PROMO_CONFIG) {
  return [
    `Promo berlaku untuk pembelian merchandise resmi ${config.bandName} di POPULIST MERCH (produk band lain tidak dihitung).`,
    'Setiap 1 pcs merch yang dibeli dihitung sebagai 1 pembelian. Akumulasi dihitung per akun/nomor WhatsApp yang sama.',
    'Hanya pesanan yang sudah dibayar lunas dan diterima yang dihitung. Pesanan batal, di-refund, atau dikembalikan tidak dihitung.',
    `Setelah mencapai ${config.targetPurchases} pembelian, hubungi WhatsApp CS (${config.whatsappNumber}) dengan menyertakan bukti order untuk klaim.`,
    `Hadiah berupa 1 (satu) tiket konser ${config.bandName} sesuai jadwal yang diumumkan: ${config.concertSchedule}.`,
    `Periode promo: ${config.startDate} – ${config.endDate}. Klaim paling lambat ${config.claimDeadline}.`,
    'Tiket tidak dapat diuangkan, dipindahtangankan, atau ditukar dengan hadiah lain. Biaya transportasi dan akomodasi ditanggung pemenang.',
    `Setiap kelipatan ${config.targetPurchases} pembelian berhak atas 1 tiket, selama kuota tiket promo masih tersedia (${config.ticketQuota} tiket).`,
    'POPULIST MERCH berhak membatalkan klaim jika ditemukan kecurangan, dan dapat mengubah S&K sewaktu-waktu dengan pemberitahuan di website.',
  ];
}
