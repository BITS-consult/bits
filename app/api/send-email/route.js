import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export async function POST(req) {
    const allowedOrigin = 'https://www.bostoninfotechsolutions.com';
    const origin = req.headers.get('origin');
    if (origin !== allowedOrigin) {
        return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }
    try {
        const body = await req.json();
        const { name, email, message } = body;

        // Validate the input
        if (!name || !email || !message) {
            return NextResponse.json(
                { message: 'Missing required fields: name, email, or message' },
                { status: 400 }
            );
        }

        // Configure Nodemailer transporter
        const transporter = nodemailer.createTransport({
            service: 'Gmail', // Or another email provider
            auth: {
                user: '#', // Your Gmail address
                pass: '#', // App password for your Gmail account
            },
        });

        // Email content
        const mailOptions = {
            from: `Website <${email}>`,
            to: 'bostoninfotechsolutions@gmail.com', // Your email address to receive messages
            subject: `${name} want's to contact ${email}`, // Sender's name
            text: `${message}`,
        };

        // Send email
        await transporter.sendMail(mailOptions);

        return NextResponse.json({ message: 'Email sent successfully!' }, { status: 200 });
    } catch (error) {
        console.error('Error sending email:', error);
        return NextResponse.json({ message: 'Error sending email' }, { status: 500 });
    }
}