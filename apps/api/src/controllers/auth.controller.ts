import { type Request, type Response } from 'express';
import jwt from 'jsonwebtoken';
import nodemailer from "nodemailer";

const signJWT = (email: string) => {
    return jwt.sign({ email }, "secret", { expiresIn: '1h' });
}

// const sendMail = async (email: string) => {
//     const transporter = nodemailer.createTransport({
//         host: "smtp.gmail.com",
//         port: 587,
//         secure: false,
//         auth: {
//             user: "ashishmohapatra24@gmail.com",
//             pass: "igwnwfikzqsxfvxl",
//         },
//     });


//     const token = signJWT(email);

//     (async () => {
//         const info = await transporter.sendMail({
//             from: 'ashishmohapatra240@gmail.com',
//             to: email,
//             subject: "Verification Token",
//             text: "Verification token is here",
//             html: `href="http://localhost:4000/verify/${token}">Verify</a>`,
//         });

//         console.log("Message sent:", info.messageId);
//     })();

// }

export const login = async (req: Request, res: Response) => {
    const { email } = req.body;

    // await sendMail(email);
    const token = signJWT(email);

    res.json({ "link": `http://localhost:4000/api/v1/auth/verify/${token}` });
}


export const verify = (req: Request, res: Response) => {
    const { token } = req.params;
    if (!token)
        return res.status(401).json({ message: "Unauthorized" });
    const decoded = jwt.verify(token, "secret");
    res.cookie("token", token, { httpOnly: true, secure: true, maxAge: 3600000 });
    res.status(200).json({ message: "User verified successfully", decoded });
}