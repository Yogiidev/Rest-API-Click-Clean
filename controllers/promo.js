const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.validatePromo = async (req, res) => {
  try {
    const { kode_promo, total_kg } = req.body;

    const promo = await prisma.promo.findFirst({
      where: {
        kode_promo,
        status: true,
        aktif_dari: { lte: new Date() },
        aktif_sampai: { gte: new Date() }
      }
    });

    if (!promo) {
      return res.status(404).json({
        success: false,
        message: "Kode promo tidak valid atau tidak aktif"
      });
    }

    if (Number(total_kg) < Number(promo.minimal_kg)) {
      return res.status(400).json({
        success: false,
        message: `Minimal ${promo.minimal_kg} kg untuk menggunakan promo ini`
      });
    }

    res.json({
      success: true,
      message: "Promo valid",
      data: promo
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Gagal memvalidasi promo",
      error: err.message
    });
  }
};

exports.getAllPromos = async (req, res) => {
  try {
    const promos = await prisma.promo.findMany({
      orderBy: { aktif_dari: 'desc' },
    });

    return res.status(200).json({
      success: true,
      message: "Daftar promo berhasil diambil.",
      data: promos,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Gagal mengambil daftar promo",
      error: err.message,
    });
  }
};
