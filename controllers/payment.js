const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getPaymentMethods = async (req, res) => {
  try {
    const metode = await prisma.metode_Pembayaran.findMany({
      select: {
        metode_id: true,
        nama: true
      }
    });

    res.json({
      success: true,
      message: "Metode pembayaran berhasil diambil",
      data: metode
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil metode pembayaran",
      error: err.message
    });
  }
};
