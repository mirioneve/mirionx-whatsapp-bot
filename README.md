# **MirionX WhatsApp Bot Documentation**

## **Project Overview**

The MirionX WhatsApp Bot is an automated assistant for MirionX Agency that:

* Provides general information about the agency.
* Responds to inquiries about services, pricing, and the website.
* Assists clients with placing orders directly via WhatsApp.
* Forwards completed orders to the agency owner.
* Understands casual Gen Z-style text (e.g., “u”, “ur”, “pls”) and responds naturally.
* Handles greetings and thanks appropriately.

---

## **Features**

1. **Automatic Replies**

   * Replies to questions about MirionX Agency, its founder, website, and services.
   * Understands keywords for prices and responds with service-specific pricing.
   * Recognizes greetings (`hi`, `hey`) and thanks (`thanks`, `ty`) and responds naturally.

2. **Order Management**

   * Guides clients through an order process: name → service → contact → additional details.
   * Forwards all order details to the agency owner’s WhatsApp number.

3. **Flexible Keyword Matching**

   * Recognizes variations in phrasing to identify client intents.
   * Supports Gen Z-style shorthand in messages.

4. **Secure Session Management**

   * Uses WhatsApp Web session via `LocalAuth`, so you don’t need to scan QR every time.

---

## **Dependencies**

This project uses Node.js and several NPM packages:

* [`whatsapp-web.js`](https://www.npmjs.com/package/whatsapp-web.js) – interface with WhatsApp Web.
* [`qrcode-terminal`](https://www.npmjs.com/package/qrcode-terminal) – generate QR codes in terminal.
* [`dotenv`](https://www.npmjs.com/package/dotenv) – manage environment variables.
* [`puppeteer-core`](https://www.npmjs.com/package/puppeteer-core) – headless browser automation (required by `whatsapp-web.js`).

---

## **Terminal Setup Instructions**

### **1. Clone the repository**

```bash
git clone git@github.com:mirioneve/mirionx-whatsapp-bot.git
cd mirionx-whatsapp-bot
```

---

### **2. Create a Node.js environment**

If using a virtual environment (optional but recommended):

```bash
npm init -y
```

---

### **3. Install dependencies**

```bash
npm install whatsapp-web.js qrcode-terminal dotenv puppeteer-core
```

---

### **4. Create a `.env` file**

```bash
touch .env
```

Add any environment variables if required (e.g., API keys). For this bot, `.env` can remain empty unless you plan to add keys later.

---

### **5. Run the bot**

```bash
node index.js
```

* A QR code will appear in your terminal.
* Scan it with your WhatsApp to log in.
* Once you see `✅ Bot is online!`, the bot is ready to receive messages.

---

### **6. Optional: Git setup**

If starting from scratch:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin git@github.com:mirioneve/mirionx-whatsapp-bot.git
git push -u origin main
```

---

## **Usage Examples**

**Client Messages → Bot Response**

| Client Message            | Bot Response Example                                                                         |
| ------------------------- | -------------------------------------------------------------------------------------------- |
| "Hi"                      | "Hello! 👋 Welcome to MirionX Agency. Type 'services' to see our offerings..."               |
| "What is MirionX Agency?" | "MirionX Agency is a creative and digital services company..."                               |
| "Show me logo prices"     | "🎯 DESIGN\nLogo GMD 450\nAdvanced Logo GMD 550..."                                          |
| "I want to order a logo"  | "Great! Let’s start your order. What is your full name?"                                     |
| "Thanks"                  | "You’re welcome! Come back again soon 😎"                                                    |
| "Website link"            | "🌐 Check out our website: [https://mirionx.great-site.net](https://mirionx.great-site.net)" |

---

## **Order Flow**

1. Client types `order` → bot asks for full name.
2. Client provides name → bot asks for service.
3. Client provides service → bot asks for contact number.
4. Client provides number → bot asks for additional details.
5. Bot confirms the order and forwards it to the agency owner.

---

## **Notes**

* Ensure Node.js v20+ is installed.
* Always run `npm install` after pulling updates from the repo.
* Bot will handle multiple clients simultaneously.
* QR login is required the first time or after clearing the session.
