// index.js
require('dotenv').config();
const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const fs = require('fs');

const client = new Client({
    authStrategy: new LocalAuth()
});

// Generate QR
client.on('qr', (qr) => {
    console.log('Scan this QR code with WhatsApp:');
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('✅ Bot is online!');
});

// Load welcome image
const welcomeImagePath = './ChatGPT Image Nov 12, 2025, 09_13_42 AM.png';
let welcomeImage = null;
if (fs.existsSync(welcomeImagePath)) {
    welcomeImage = MessageMedia.fromFilePath(welcomeImagePath);
} else {
    console.warn('⚠️ Welcome image not found at:', welcomeImagePath);
}

// MirionX Agency info
const generalInfo = {
    description: "MirionX Agency is a creative and digital services company offering website design, graphic design, social media setup, and branding solutions. Founded by Mirion Eve. Visit us at https://mirionx.great-site.net",
    website: "https://mirionx.great-site.net",
    email: "contactmirionx@gmail.com",
    whatsapp: "+220 369 6023"
};

const agencyInfo = {
    website: generalInfo.website,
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

// Track users (persistent)
const greetedFile = './greetedUsers.json';
let greetedUsers = new Set();

if (fs.existsSync(greetedFile)) {
    try {
        greetedUsers = new Set(JSON.parse(fs.readFileSync(greetedFile, 'utf-8')));
    } catch (err) {
        console.error('⚠️ Failed to load greeted users:', err);
    }
}

function saveGreetedUsers() {
    fs.writeFileSync(greetedFile, JSON.stringify(Array.from(greetedUsers)));
}

// Active order sessions
const orderSessions = {};

// ⚙️ Improved keyword detection
function checkKeywords(text, keywords) {
    text = text.toLowerCase().replace(/[^\w\s]/g, ''); // remove punctuation
    if (keywords.some(keyword => text.includes(keyword))) return true;

    // Extended pattern matching for natural phrases
    if (text.match(/(show|list|tell|give|display).*(service|offer|provide)/)) return true;
    if (text.match(/(what).*(service|offer|provide|do you have)/)) return true;
    if (text.match(/(contact|reach|email|phone|number)/)) return true;

    return false;
}

// 🧠 Handle messages
client.on('message', async msg => {
    const chatId = msg.from;
    const normalizedText = msg.body.toLowerCase();

    // First-time greeting
    if (!greetedUsers.has(chatId)) {
        greetedUsers.add(chatId);
        saveGreetedUsers();

        if (welcomeImage) {
            await client.sendMessage(chatId, welcomeImage, {
                caption: "Yo! 👋 Welcome to *MirionX Agency.*\nType 'services' to see what we offer, 'price' for pricing, or 'order' to place an order."
            });
        } else {
            await msg.reply("Yo! 👋 Welcome to *MirionX Agency.*\nType 'services' to see what we offer, 'price' for pricing, or 'order' to place an order.");
        }
        return;
    }

    // Repeat greeting
    if (checkKeywords(normalizedText, ['hi', 'hello', 'hey'])) {
        await msg.reply("👋 Hey again! What can I help u with? Type 'services', 'price', or 'order'.");
        return;
    }

    // Active order sessions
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
                await msg.reply('Any extra details for ur order? (Type "none" if none)');
                break;
            case 4:
                session.data.details = msg.body;
                await msg.reply('✅ Order received! Our team will reach out soon.');

                const orderMessage = `📦 *New Order!*\n\n👤 Name: ${session.data.name}\n🧩 Service: ${session.data.service}\n📞 Contact: ${session.data.contact}\n📝 Details: ${session.data.details}`;
                await client.sendMessage(`${agencyInfo.whatsapp}@c.us`, orderMessage);
                delete orderSessions[chatId];
                break;
        }
        return;
    }

    // Services
    if (checkKeywords(normalizedText, ['services', 'offer', 'provide'])) {
        await msg.reply(`Here r the main categories:\n1️⃣ Website\n2️⃣ Design\n3️⃣ Google / Business\n4️⃣ Social Media\n5️⃣ Documents & Students\n6️⃣ Video & Content\n7️⃣ Premium\n\nType the service name or "price" for details, or "order" to start.`);
        return;
    }

    // Pricing
    if (checkKeywords(normalizedText, ['price', 'cost', 'how much', 'pricing'])) {
        let prices = '';
        for (const category in agencyInfo.services) {
            prices += `\n🎯 ${category.toUpperCase()}\n${agencyInfo.services[category]}\n`;
        }
        await msg.reply(prices);
        return;
    }

    // Contact info
    if (checkKeywords(normalizedText, ['contact', 'email', 'number', 'reach', 'phone'])) {
        await msg.reply(`📞 *Contact Details:*\n\n💬 WhatsApp: ${generalInfo.whatsapp}\n📧 Email: ${generalInfo.email}\n🌐 Website: ${generalInfo.website}`);
        return;
    }

    // Website
    if (checkKeywords(normalizedText, ['website', 'link', 'site'])) {
        await msg.reply(`🌐 Check out our website: ${agencyInfo.website}`);
        return;
    }

    // Founder info
    if (checkKeywords(normalizedText, ['founder', 'about', 'mirionx'])) {
        await msg.reply(generalInfo.description);
        return;
    }

    // Start order
    if (checkKeywords(normalizedText, ['order', 'buy', 'get service'])) {
        orderSessions[chatId] = { step: 1, data: {} };
        await msg.reply('Cool! Lemme start ur order. What’s ur full name?');
        return;
    }

    // Thanks
    if (checkKeywords(normalizedText, ['thanks', 'thank you', 'thx', 'ty'])) {
        const responses = [
            'You’re welcome! 😎',
            'No prob, come back anytime!',
            'Anytime! 👌',
            'Glad I could help!',
            'No worries, hit me up again soon!'
        ];
        await msg.reply(responses[Math.floor(Math.random() * responses.length)]);
        return;
    }

    // Default fallback
    await msg.reply('Sorry, I didn’t catch that. Type "services", "price", "website", or "order".');
});

client.initialize();
