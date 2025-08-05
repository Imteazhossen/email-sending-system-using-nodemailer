const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const nodemailer = require("nodemailer");

dotenv.config();
const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());


// Test route 
app.get('/', (req, res) => {
    res.send("Backend is running...");
})

const emailTransporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.ZAP_EMAIL,
        pass: process.env.ZAP_EMAIL_PASS
    }
})

//Email route 
app.get('/send-payment-email', async (req, res) => {
    const paymentInfo = {
        transactionId: 'aaaaaaaaaaaa',
        user: 'imteaz.hossen693@gmail.com',
        parcelInfo: "send 20 kg mango",
    }

    const emailObj = {
        from: `Example Team" ${process.env.ZAP_EMAIL}`, // sender address
        to: paymentInfo.user,
        subject: "Zap parcel delivery confirmation email", // Subject line
        html: `<b>Thank you for the payment, we have collected your delivery </b>
            <br>
            <br>
            <p> TransactionID: ${paymentInfo.transactionId}</p>
            <br>
            <br>
            <p> if you face any issue please reply to this email </p>
            <button>Click here </button>
            <br>
            <p>Parcel Info: ${paymentInfo.parcelInfo}</p>`,
    }

    try {
        const emailInfo = await emailTransporter.sendMail(emailObj);
        console.log('email sent', emailInfo.messageId);
        res.send({ result: 'success' })
    }
    catch (err) {
        console.log('email send error');
        res.send({ result: 'email failed' })

    }

}
)

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})