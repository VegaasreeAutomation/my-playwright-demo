const nodemailer = require('nodemailer');

async function sendMail() {

    let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'Vegaasree.automation@gmail.com',
            pass: 'puyt iven cgkv jtok'
        }
    });

    let info = await transporter.sendMail({
        from: 'Vegaasree.automation@gmail.com',
        to: 'Vegaasree.automation@gmail.com',
        subject: 'Playwright Automation Success',
        text: 'Repository downloaded successfully.',

        attachments: [
            {
                filename: 'report.json',
                path: '../report.json'
            },
            {
                filename: 'execution.log',
                path: '../execution.log'
            }
        ]
    });

    console.log("Mail sent successfully");
    console.log(info.messageId);
}

sendMail().catch(console.error);
