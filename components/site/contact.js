// /pages/api/contact.js
import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  const { name, email, phone, service, message } = req.body || {};

  // Validación básica
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Faltan campos obligatorios (nombre, email, mensaje)." });
  }

  try {
    // Transporter SMTP (Zoho)
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,          // ej: smtp.zoho.com
      port: Number(process.env.SMTP_PORT),  // ej: 465
      secure: true,                         // true para 465
      auth: {
        user: process.env.SMTP_USER,        // ej: ventas@tudominio.cl
        pass: process.env.SMTP_PASS,        // contraseña o app password
      },
    });

    // Contenido del mensaje
    const subject = `Nueva consulta desde la web: ${service || "Contacto"}`;

    const text = `
Nombre: ${name}
Email: ${email}
Teléfono: ${phone || "-"}
Interés/Servicio: ${service || "-"}
Mensaje:
${message}
`.trim();

    // Enviar
    await transporter.sendMail({
      from: `"Web Comercial Santis" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO || process.env.SMTP_USER,
      replyTo: email, // para que puedas responder directo al cliente
      subject,
      text,
    });

    return res.status(200).json({ ok: true, message: "Enviado" });
  } catch (err) {
    console.error("Error enviando correo:", err);
    return res.status(500).json({ error: "Error al enviar correo." });
  }
}
