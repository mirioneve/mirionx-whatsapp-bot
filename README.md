# **MirionX WhatsApp Bot Documentation**

## **Project Overview**

The **MirionX WhatsApp Bot** is an automated assistant for **MirionX Agency** that:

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

You can leave it empty unless you plan to add API keys later.

---

### **5. Run the bot**

```bash
node index.js
```

**Be patient —** before the QR code appears, the bot initializes the WhatsApp Web session.
You’ll see messages like this:

```
> Initializing...
> Launching browser...
> Waiting for QR code...
```

👉 **Do not close the terminal** during this time.

Once the QR code appears:

1. Open **WhatsApp** on your phone.
2. Tap **⋮ (Menu)** → **Linked Devices** → **Link a Device**.
3. Scan the QR displayed in your terminal.
4. Wait for the success message:

   ```
   ✅ Bot is online!
   ```

This means your device is linked and ready.

> You’ll only need to scan once.
> The session is saved automatically in a local folder named `.wwebjs_auth`.

---

### **6. Optional: Git setup**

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

## **Troubleshooting**

### ⚠️ **Problem: QR code keeps regenerating every second**

**Cause:**
This happens when WhatsApp can’t save or load your authentication session properly.
Usually it’s because the `.wwebjs_auth` folder is missing, corrupted, or inaccessible.

**Fix:**

1. Stop the bot (`Ctrl + C` in terminal).
2. Delete the existing session folder (if it’s broken):

   ```bash
   rm -rf .wwebjs_auth
   ```
3. Make sure your bot has permission to write files in the project directory.
4. Re-run the bot:

   ```bash
   node index.js
   ```
5. Scan the QR code again.
6. Wait until you see `✅ Bot is online!`.

✅ After this, the session will be saved correctly and the QR will stop regenerating.

---

### 🚫 **Problem: QR doesn’t appear at all**

**Possible Causes:**

* Poor internet connection.
* WhatsApp Web blocked by a firewall or proxy.
* Puppeteer not installed correctly.

**Fix:**

```bash
npm install puppeteer
```

Then re-run the bot.

---

### 🧹 **Problem: Bot not responding after being “online”**

1. Restart the bot.
2. Ensure your WhatsApp is still logged in (check from phone → Linked Devices).
3. If issue persists, delete `.wwebjs_auth` and re-link.

---

## **Notes**

* Use **Node.js v20+** for best compatibility.
* Always run `npm install` after pulling new updates.
* The bot can handle **multiple chats at once**.
* QR scan is needed only once unless session files are deleted.
* To completely reset login, delete `.wwebjs_auth` and restart.


