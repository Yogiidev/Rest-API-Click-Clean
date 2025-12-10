const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET;

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS
  }
});

const register = async (req, res) => {
  try {
    const { username, email, password, phone, role } = req.body;

    const exist = await prisma.user.findFirst({
      where: { OR: [{ username }, { email }] }
    });
    if (exist) return res.status(400).json({ message: 'Username atau email sudah terdaftar' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        username,
        email,
        password: hashedPassword,
        phone,
        role: role || 'user'
      }
    });

    res.status(201).json({ message: 'Registrasi berhasil', user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await prisma.user.findUnique({ where: { username } });
    if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: 'Password salah' });

    const token = jwt.sign(
      { user_id: user.user_id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.status(200).json({ message: 'Login berhasil', token, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { email, new_password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ message: 'Email tidak ditemukan' });

    if (!user.otp_verified) {
      return res.status(403).json({ message: 'OTP belum diverifikasi' });
    }

    const hashedPassword = await bcrypt.hash(new_password, 10);

    await prisma.user.update({
      where: { email },
      data: { password: hashedPassword, otp_verified: false }
    });

    res.status(200).json({ message: 'Password berhasil direset' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ message: 'Email tidak ditemukan' });

    const kode_otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otp_expired_at = new Date(Date.now() + 5 * 60 * 1000); // 10 menit

    await prisma.user.update({
      where: { email },
      data: { kode_otp, otp_expired_at }
    });

    await transporter.sendMail({
      from: `"Laundry System" <${process.env.MAIL_USER}>`,
      to: email,
      subject: 'Kode OTP Reset Password - Click&Clean',
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h3>Halo ${user.username},</h3>
          <p>Kami menerima permintaan untuk mereset kata sandi akun <b>Click&Clean</b> milik Anda.</p>
          <p>Berikut adalah kode OTP Anda:</p>
          <h2 style="color:#2E86C1">${kode_otp}</h2>
          <p>Kode ini berlaku selama <b>5 menit</b>. Mohon jangan berikan kode ini kepada siapa pun demi keamanan akun Anda.</p>
          <br>
          <p>Jika Anda tidak merasa melakukan permintaan reset kata sandi, harap abaikan email ini.</p>
          <p>Terima kasih atas perhatian Anda.</p>
          <p>Salam hangat,</p>
          <p><b>Tim Click&Clean</b></p>
        </div>
      `
    });

    res.status(200).json({
      message: 'Kode OTP telah dikirim ke email Anda.'
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Gagal mengirim OTP', error: err.message });
  }
};

const verifyOtp = async (req, res) => {
  try {
    const { email, kode_otp } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ message: 'Email tidak ditemukan' });

    if (!user.kode_otp || !user.otp_expired_at) {
      return res.status(400).json({ message: 'OTP belum dikirim' });
    }

    if (user.kode_otp !== kode_otp || new Date() > user.otp_expired_at) {
      return res.status(400).json({ message: 'Kode OTP tidak valid atau sudah kadaluarsa' });
    }

    await prisma.user.update({
      where: { email },
      data: {
        otp_verified: true,
        kode_otp: null,
        otp_expired_at: null
      }
    });

    res.status(200).json({ message: 'OTP berhasil diverifikasi. Silakan reset password.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  register,
  login,
  sendOtp,
  resetPassword,
  verifyOtp
};