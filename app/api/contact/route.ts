import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, service, message } = await request.json()

    if (!name || !email) {
      return NextResponse.json(
        { error: 'Имя и email обязательны для заполнения' },
        { status: 400 }
      )
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    const mailOptions = {
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_EMAIL || 'tarot@example.com',
      subject: `Новая заявка от ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #f59e0b; margin-bottom: 20px;">Новая заявка с сайта</h2>
          
          <div style="background: #f9f9f9; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
            <h3 style="color: #333; margin-top: 0;">Контактная информация:</h3>
            <p><strong>Имя:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            ${phone ? `<p><strong>Телефон:</strong> ${phone}</p>` : ''}
            ${service ? `<p><strong>Услуга:</strong> ${service}</p>` : ''}
          </div>
          
          ${message ? `
            <div style="background: #f9f9f9; padding: 20px; border-radius: 10px;">
              <h3 style="color: #333; margin-top: 0;">Сообщение:</h3>
              <p style="white-space: pre-wrap;">${message}</p>
            </div>
          ` : ''}
          
          <div style="margin-top: 30px; padding: 15px; background: #fef3cd; border-radius: 5px;">
            <p style="margin: 0; color: #856404;">
              <strong>Рекомендация:</strong> Свяжитесь с клиентом в течение часа для максимальной конверсии.
            </p>
          </div>
        </div>
      `,
    }

    await transporter.sendMail(mailOptions)

    return NextResponse.json(
      { message: 'Заявка успешно отправлена' },
      { status: 200 }
    )
      } catch (error) {
      return NextResponse.json(
        { error: 'Ошибка отправки заявки' },
        { status: 500 }
      )
    }
}
