const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getDashboard = async (req, res) => {
  try {
    const rawUserId = req.user?.user_id ?? req.query.user_id;
    const user_id = Number(rawUserId);

    if (!user_id || Number.isNaN(user_id)) {
      return res.status(400).json({
        success: false,
        message: 'user_id diperlukan',
      });
    }

    const user = await prisma.user.findUnique({
      where: { user_id },
      select: {
        user_id: true,
        username: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User tidak ditemukan',
      });
    }

    const pesananTerakhir = await prisma.pesanan.findFirst({
      where: { user_id },
      orderBy: { dibuat_pada: 'desc' },
      include: {
        layanan: {
          select: { nama_layanan: true },
        },
        promo: {
          select: {
            kode_promo: true,
            tipe_diskon: true,
            nilai_diskon: true,
            minimal_kg: true,
          },
        },
        metode: {
          select: { nama: true },
        },
        waktu: {
          select: { waktu: true },
        },
      },
    });

    const totalTagihan = pesananTerakhir && pesananTerakhir.total_harga
      ? Number(pesananTerakhir.total_harga)
      : 0;

    const pesananOutput = pesananTerakhir
      ? {
          pesanan_id: pesananTerakhir.pesanan_id,
          status_pesanan: pesananTerakhir.status_pesanan,
          status_pesanan_text: mapStatusPesanan(pesananTerakhir.status_pesanan),
          alamat: pesananTerakhir.alamat,
          layanan: pesananTerakhir.layanan?.nama_layanan || null,
          metode_pembayaran: pesananTerakhir.metode?.nama || null,
          waktu_jemput: pesananTerakhir.waktu?.waktu || null,
          total_kg: pesananTerakhir.total_kg,
          total_harga: pesananTerakhir.total_harga,
          promo: pesananTerakhir.promo || null,
          dibuat_pada: pesananTerakhir.dibuat_pada,
        }
      : null;

    const sekarang = new Date();
    const promoAktif = await prisma.promo.findMany({
      where: {
        status: true,
        aktif_dari: { lte: sekarang },
        aktif_sampai: { gte: sekarang },
      },
      orderBy: { aktif_dari: 'desc' },
      select: {
        promo_id: true,
        kode_promo: true,
        deskripsi: true,
        tipe_diskon: true,
        nilai_diskon: true,
        minimal_kg: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: 'Data dashboard berhasil dimuat',
      data: {
        user_id: user.user_id,
        username: user.username,
        pesananTerakhir: pesananOutput,
        totalTagihan,
        promoAktif,
      },
    });
  } catch (error) {
    console.error('Error Dashboard:', error);
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
      error: error.message,
    });
  }
};

function mapStatusPesanan(status) {
  switch (status) {
    case 1: return 'Dijemput';
    case 2: return 'Diproses';
    case 3: return 'Diantar';
    case 4: return 'Selesai';
    default: return 'Tidak diketahui';
  }
}

module.exports = { getDashboard };
