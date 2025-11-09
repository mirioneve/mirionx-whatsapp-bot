// index.js
require('dotenv').config();
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth()
});

// Generate QR code
client.on('qr', (qr) => {
    console.log('Scan this QR code with WhatsApp:');
    qrcode.generate(qr, { small: true });
});

// Bot ready
client.on('ready', () => {
    console.log('✅ Bot is online!');
});

// MirionX Agency data
const generalInfo = {
    description: "MirionX Agency is a creative and digital services company offering website design, graphic design, social media setup, and branding solutions. Founded by Mirion Eve. Visit us at https://mirionx.great-site.net",
    website: "https://mirionx.great-site.net",
};

const agencyInfo = {
    website: 'https://mirionx.great-site.net',
    whatsapp: '2203696023',
    services: {
        website: 'Starter (1–3 pages) GMD 3,100\nStandard (4–6 pages) GMD 5,000\nAdvanced (7+ pages) GMD 7,500\nE-Commerce Store GMD 10,000\nMonthly Maintenance GMD 750',
        design: 'Logo GMD 450\nAdvanced Logo GMD 550\nLogo + Brand Guide GMD 700\nFlyer / Poster / Menu GMD 450\nBusiness Card GMD 350\nCertificate / ID / Invite GMD 450\nResume / Invoice / Letterhead GMD 350\nEditable Templates (CV, Certs) GMD 500',
        google: 'Google Business Profile GMD 300\nGMB + Business Card GMD 450\nProposal / Pricing Sheet GMD 500\nMonthly Maintenance GMD 300',
        social: 'Profile Picture + Banner GMD 400\nIG/WhatsApp Setup GMD 250\nPosts / Story Covers GMD 449\nPosts Templates GMD 549',
        documents: 'Study Notes / Timetables GMD 250–300\nSmart Money Tracker GMD 500\nStudent ID Design GMD 350',
        video: 'Basic Ad Video GMD 750\nVideo Editing GMD 550 for < 20mins\nLogo Animation GMD 1,000\nPromo Reel (IG/FB) GMD 500-700',
        premium: 'Premium Website GMD 12,499\nPremium Logo GMD 600\nPremium Graphic Designing GMD 1,500\nPremium Custom Shirt Designing GMD 1,000\nPremium Custom Shirt Printing GMD 700 per 1\nPremium Combo GMD 19,999'
    }
};

// Order tracking
const orderSessions = {}; // key: client ID, value: { step, data }

// Utility function: check keywords
function checkKeywords(text, keywords) {
    text = text.toLowerCase();
    return keywords.some(keyword => text.includes(keyword));
}

// Handle incoming messages
client.on('message', async msg => {
    const chatId = msg.from;
    const normalizedText = msg.body.toLowerCase();

    // Check if client is in ordering session
    if (orderSessions[chatId]) {
        const session = orderSessions[chatId];

        switch (session.step) {
            case 1:
                session.data.name = msg.body;
                session.step = 2;
                await msg.reply('Thanks! What service would u like to order?');
                break;
            case 2:
                session.data.service = msg.body;
                session.step = 3;
                await msg.reply('Got it. Pls provide ur contact number.');
                break;
            case 3:
                session.data.contact = msg.body;
                session.step = 4;
                await msg.reply('Any additional details or instructions for ur order? (Type "none" if no details)');
                break;
            case 4:
                session.data.details = msg.body;
                await msg.reply('✅ Your order has been received! Our team will contact u soon.');

                // Forward order to your WhatsApp
                const orderMessage = `📦 New Order Received!\n\nName: ${session.data.name}\nService: ${session.data.service}\nContact: ${session.data.contact}\nDetails: ${session.data.details}`;
                await client.sendMessage(`${agencyInfo.whatsapp}@c.us`, orderMessage);

                delete orderSessions[chatId]; // end session
                break;
        }
        return;
    }

    // Greetings
    if (checkKeywords(normalizedText, ['hello', 'hi', 'hey'])) {
        await msg.reply('Yo! 👋 Welcome to MirionX Agency. Type "services" to see what we offer, "price" for pricing, or "order" to place an order.');
        return;
    }

    // Services
    if (checkKeywords(normalizedText, ['services', 'offer', 'provide', 'what do you do'])) {
        await msg.reply(`Here r the main categories of MirionX Agency services:\n1️⃣ Website\n2️⃣ Design\n3️⃣ Google / Business\n4️⃣ Social Media\n5️⃣ Documents & Students\n6️⃣ Video & Content\n7️⃣ Premium\n\nType the service name or "price" for details, or "order" to place an order.`);
        return;
    }

    // Prices
    if (checkKeywords(normalizedText, ['price', 'cost', 'how much', 'pricing'])) {
        let prices = '';
        for (const category in agencyInfo.services) {
            prices += `\n🎯 ${category.toUpperCase()}\n${agencyInfo.services[category]}\n`;
        }
        await msg.reply(prices);
        return;
    }

    // Website
    if (checkKeywords(normalizedText, ['website', 'link', 'site'])) {
        await msg.reply(`🌐 Check out our website: ${agencyInfo.website}`);
        return;
    }

    // Founder / General info
    if (checkKeywords(normalizedText, ['founder', 'who started', 'who founded', 'about mirionx', 'mirionx'])) {
        await msg.reply(generalInfo.description);
        return;
    }

    // Order initiation
    if (checkKeywords(normalizedText, ['order', 'buy', 'get service'])) {
        orderSessions[chatId] = { step: 1, data: {} };
        await msg.reply('Cool! Lemme start ur order. What is ur full name?');
        return;
    }

    // Gratitude / thanks
    if (checkKeywords(normalizedText, ['thanks', 'thank you', 'thx', 'ty'])) {
        const responses = [
            'You’re welcome! 😎',
            'No prob, come back anytime!',
            'Anytime! 👌',
            'Glad I could help!',
            'No worries, hit me up again soon!'
        ];
        const reply = responses[Math.floor(Math.random() * responses.length)];
        await msg.reply(reply);
        return;
    }

    // Fallback
    await msg.reply('Sorry, I didn’t catch that. U can type "services" to see what we offer, "price" for pricing, "website" to visit our site, or "order" to place an order.');
});

// Start the bot
client.initialize();
