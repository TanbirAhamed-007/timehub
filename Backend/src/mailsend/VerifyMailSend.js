
import nodemailer from 'nodemailer'
import dotenv from 'dotenv/config'

export const mailsend = async (token, email) => {
    const transport = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.mailuser,
            pass: process.env.pass
        }
    });

    const mailConfiguration = {
        from: process.env.mailuser,
        to: email,
        subject: "User verification purpose",
        html: `
<div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
    <div style="max-width: 500px; margin: auto; background: #ffffff; padding: 30px; border-radius: 10px; text-align: center;">
        
        <h2 style="color: #333;">🔐 Account Verification</h2>
        
        <p style="color: #555; font-size: 16px;">
            Use the code below to verify your account
        </p>

        <div style="margin: 25px 0;">
            <div style="background: #000; color: #fff; padding: 15px; font-size: 16px; border-radius: 8px; word-break: break-all;">
                ${token}
            </div>
        </div>

        <p style="color: #888; font-size: 14px;">
            This code will expire in 5 minutes.
        </p>

        <hr style="margin: 25px 0;">

        <p style="color: #aaa; font-size: 12px;">
            If you didn’t request this, you can ignore this email.
        </p>

    </div>
</div>
`
    };

    try {
        console.log("VERIFY EMAIL SENDING START");

        const info = await transport.sendMail(mailConfiguration);

        console.log("VERIFY EMAIL SENT SUCCESSFULLY", info.messageId);

        return info;

    } catch (error) {
        console.log("VERIFY EMAIL ERROR:", error.message);
        throw error;
    }
}
