const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.createOrder = async (req, res) => {
  try {
    const {
      nama,
      alamat,
      layanan_id,
      waktu_id,
      metode_id,
      promo_id,
      catatan
    } = req.body;

    const user_id = req.user?.id || 1;

    if (!user_id || !alamat || !layanan_id || !waktu_id || !metode_id) {
      return res.status(400).json({
        success: false,
        message: "Field wajib tidak lengkap."
      });
    }

    const order = await prisma.pesanan.create({
      data: {
        user_id,
        alamat,
        layanan_id,
        waktu_id,
        metode_id,
        promo_id: promo_id && promo_id !== '' ? Number(promo_id) : null,
        catatan: catatan || null,
        status_pesanan: 1,
        status_pembayaran: "belum",
        total_kg: null,
        total_harga: null
      }
    });

    return res.status(201).json({
      success: true,
      message: "Pesanan berhasil dibuat.",
      data: order
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Terjadi kesalahan server",
      error: error.message
    });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const user_id = req.user?.id || 1; 

    if (!user_id) {
      return res.status(401).json({
        success: false,
        message: "User belum login atau token tidak valid."
      });
    }

    const orders = await prisma.pesanan.findMany({
      where: { user_id: Number(user_id) },
      orderBy: { dibuat_pada: 'desc' },
      include: {
        layanan: true,
        promo: true,
        metode: true,
        waktu: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Daftar pesanan user berhasil diambil.",
      data: orders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Terjadi kesalahan server",
      error: error.message,
    });
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.pesanan.delete({
      where: { pesanan_id: Number(id) }
    });

    res.json({
      success: true,
      message: "Pesanan berhasil dibatalkan."
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal membatalkan pesanan",
      error: error.message
    });
  }
};
