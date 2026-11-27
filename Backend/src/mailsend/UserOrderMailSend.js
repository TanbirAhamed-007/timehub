import nodemailer from 'nodemailer'
import dotenv from 'dotenv/config'

export const UserorderMail = async (productname, email) => {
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
        subject: "🎉 Order Confirmed",

        html: `
        <div style="font-family: Arial, sans-serif; background:#f4f4f4; padding:20px;">
            <div style="max-width:600px; margin:auto; background:#ffffff; padding:25px; border-radius:10px; box-shadow:0 0 10px rgba(0,0,0,0.1);">

                <h2 style="text-align:center; color:#27ae60;">✅ Order Confirmed</h2>

                <p style="font-size:16px; color:#555;">
                    Hello,
                </p>

                <p style="font-size:15px; color:#555;">
                    Thank you for your order! Your product has been successfully placed.
                </p>

                <div style="background:#f9f9f9; padding:15px; border-radius:8px; margin-top:15px;">
                    <p><strong>📦 Product Name:</strong> ${productname}</p>
                </div>

                <p style="margin-top:20px; font-size:15px; color:#555;">
                    🚚 Delivery Time: <strong>5 - 7 Days</strong>
                </p>

                <div style="text-align:center; margin-top:25px;">
                    <a href="#" 
                       style="background:#3498db; color:#fff; padding:10px 20px; text-decoration:none; border-radius:5px;">
                       Track Order
                    </a>
                </div>

                <p style="margin-top:30px; font-size:13px; color:#999; text-align:center;">
                    If you have any questions, feel free to contact us.
                </p>

            </div>
        </div>
        `
    };

    transport.sendMail(mailConfiguration, function (error, info) {
        if (error) {
            console.log("Email cannot be sent!", error)
        } else {
            console.log("Email sent successfully")
            console.log(info);
        }
    })
}