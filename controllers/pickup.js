const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getPickupTimes = async (req, res) => {
  try {
    const data = await prisma.waktu_Jemput.findMany({
      orderBy: { waktu_id: "asc" }
    });

    res.json({
      success: true,
      message: "Daftar waktu jemput berhasil diambil",
      data
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Gagal mengambil waktu jemput",
      error: err.message
    });
  }
};
