const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.createAlamat = async (req, res) => {
  try {
    const user_id = req.user?.id || 1;
    const { alamat_lengkap, is_default } = req.body;

    if (!user_id || !alamat_lengkap) {
      return res.status(400).json({
        success: false,
        message: "user_id atau alamat_lengkap tidak boleh kosong",
      });
    }

    if (is_default === true) {
      await prisma.alamat.updateMany({
        where: { user_id: Number(user_id) },
        data: { is_default: false },
      });
    }

    const alamat = await prisma.alamat.create({
      data: {
        user_id: Number(user_id),
        alamat_lengkap,
        is_default: Boolean(is_default) || false,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Alamat berhasil ditambahkan",
      data: alamat,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal menambah alamat",
      error: error.message,
    });
  }
};

exports.getMyAlamat = async (req, res) => {
  try {
    const user_id = req.user?.id || 1;

    if (!user_id) {
      return res.status(401).json({
        success: false,
        message: "User belum login atau token tidak valid",
      });
    }

    const alamats = await prisma.alamat.findMany({
      where: { user_id: Number(user_id) },
      orderBy: { alamat_id: 'desc' },
    });

    return res.status(200).json({
      success: true,
      message: "Daftar alamat berhasil diambil",
      data: alamats,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal mengambil alamat",
      error: error.message,
    });
  }
};

exports.deleteAlamat = async (req, res) => {
  try {
    const user_id = req.user?.id || 1;
    const { id } = req.params;

    if (!user_id) {
      return res.status(401).json({
        success: false,
        message: "User belum login atau token tidak valid",
      });
    }

    await prisma.alamat.delete({
      where: { alamat_id: Number(id) },
    });

    return res.status(200).json({
      success: true,
      message: "Alamat berhasil dihapus",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Gagal menghapus alamat",
      error: error.message,
    });
  }
};
