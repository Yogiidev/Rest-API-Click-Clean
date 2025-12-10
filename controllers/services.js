const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getServices = async (req, res) => {
  try {
    const data = await prisma.layanan.findMany({
      orderBy: { layanan_id: "asc" }
    });

    res.json({
      success: true,
      message: "Daftar layanan berhasil diambil",
      data
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Gagal mengambil layanan",
      error: err.message
    });
  }
};
