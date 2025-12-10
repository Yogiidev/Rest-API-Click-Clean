// controllers/user.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const getUserProfile = async (req, res) => {
  try {
    const user_id = req.user.user_id;

    const user = await prisma.user.findUnique({
      where: { user_id },
      select: {
        user_id: true,
        username: true,
        email: true,
        phone: true,
      }
    });

    if (!user)
      return res.status(404).json({ success: false, message: 'User tidak ditemukan' });

    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Gagal memuat profil user',
      error: error.message,
    });
  }
};

const updateUserProfile = async (req, res) => {
  try {
    const user_id = req.user.user_id;
    const { username, phone } = req.body;

    const updated = await prisma.user.update({
      where: { user_id },
      data: {
        username,
        phone
      },
      select: {
        user_id: true,
        username: true,
        email: true,
        phone: true,
      }
    });

    res.json({
      success: true,
      message: "Profil berhasil diperbarui",
      data: updated
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal update profil",
      error: error.message,
    });
  }
};

module.exports = {
  getUserProfile,
  updateUserProfile
};