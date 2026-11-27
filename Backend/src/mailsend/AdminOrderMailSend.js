import nodemailer from 'nodemailer'
import dotenv from 'dotenv/config'

export const AdminorderMail = async (adminemail, productid, buyername, number) => {
    console.log(adminemail);

    const transport = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.mailuser,
            pass: process.env.pass
        }
    });

    const mailConfiguration = {
        from: process.env.mailuser,
        to: adminemail,
        subject: "🛒 New Order Received",
        
        html: `
        <div style="font-family: Arial, sans-serif; background-color:#f4f4f4; padding:20px;">
            <div style="max-width:600px; margin:auto; background:white; padding:20px; border-radius:10px; box-shadow:0 0 10px rgba(0,0,0,0.1);">
                
                <h2 style="color:#2c3e50; text-align:center;">🛍️ New Order Alert</h2>
                
                <p style="font-size:16px; color:#555;">
                    Hello Admin,
                </p>

                <p style="font-size:15px; color:#555;">
                    You have received a new order. Here are the details:
                </p>

                <div style="margin-top:20px; padding:15px; background:#f9f9f9; border-radius:8px;">
                    <p><strong>👤 Buyer Name:</strong> ${buyername}</p>
                    <p><strong>📦 Product ID:</strong> ${productid}</p>
                    <p><strong>📞 Contact Number:</strong> ${number}</p>
                </div>

                <div style="text-align:center; margin-top:25px;">
                    <a href="#" 
                       style="background:#27ae60; color:white; padding:10px 20px; text-decoration:none; border-radius:5px;">
                       View Order
                    </a>
                </div>

                <p style="margin-top:30px; font-size:12px; color:#999; text-align:center;">
                    This is an automated message. Please do not reply.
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