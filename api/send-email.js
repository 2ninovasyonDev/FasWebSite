import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // CORS Ayarları (Tarayıcı engellemelerini önlemek için)
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  // Preflight isteği için OK dön
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { userInfo, selection } = req.body;

  if (!userInfo || !selection) {
    return res.status(400).json({ error: 'Eksik bilgi gönderildi.' });
  }

  try {
    // SMTP Ayarları - Çevresel Değişkenlerden (Environment Variables) alınacak
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.gmail.com', // Varsayılan Gmail
      port: parseInt(process.env.EMAIL_PORT || '587'),
      secure: false, // Genellikle 587 için false, 465 için true
      auth: {
        user: process.env.EMAIL_USER, // bilgi@2ninovasyon veya aracı mail hesabı
        pass: process.env.EMAIL_PASS, // Uygulama şifresi
      },
    });

    const mailOptions = {
      from: `"FAS Audit Web Form" <${process.env.EMAIL_USER}>`,
      to: 'batukl89steam@gmail.com', // Alıcı
      subject: `Yeni Teklif Talebi: ${userInfo.fullName}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 5px;">
          <h2 style="color: #333;">Yeni Müşteri Teklif İsteği</h2>
          
          <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
            <h3 style="margin-top: 0; color: #555;">👤 Müşteri Bilgileri</h3>
            <p><strong>Ad Soyad:</strong> ${userInfo.fullName}</p>
            <p><strong>Telefon:</strong> <a href="tel:${userInfo.phone}">${userInfo.phone}</a></p>
            <p><strong>E-posta:</strong> <a href="mailto:${userInfo.email}">${userInfo.email}</a></p>
          </div>

          <div style="background-color: #f0f7ff; padding: 15px; border-radius: 5px;">
            <h3 style="margin-top: 0; color: #555;">📋 Talep Detayları</h3>
            <p><strong>Şirket Sayısı:</strong> ${selection.companyCount}</p>
            <p><strong>Seçilen Modüller (${selection.modules.length}):</strong></p>
            <ul>
              ${selection.modules.map(m => `<li style="margin-bottom: 5px;">${m}</li>`).join('')}
            </ul>
          </div>
          
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
          <p style="font-size: 12px; color: #999;">Bu mail fas-audit.com.tr web sitesi üzerinden gönderilmiştir.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    return res.status(200).json({ message: 'Teklif talebiniz başarıyla alındı.' });
  } catch (error) {
    console.error('Mail gönderme hatası:', error);
    return res.status(500).json({ error: 'Mail gönderilemedi.', details: error.message });
  }
}

