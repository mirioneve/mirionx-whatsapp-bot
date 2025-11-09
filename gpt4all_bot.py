# gpt4all_bot.py
from gpt4all import GPT4All
import sys
import json

# Load GPT4All model (download if first time)
model = GPT4All("ggml-gpt4all-j-v1.3-groovy")

# Get input message from Node.js
input_msg = sys.argv[1]

# Define MirionX knowledge
mirionx_info = """
MirionX Agency services and prices:

🖥️ Website Design
Starter (1–3 pages)	GMD 3,000
Standard (4–6 pages)	GMD 5,000
Advanced (7+ pages)	GMD 7,500
E-Commerce Store	GMD 10,000
Monthly Maintenance	GMD 750

🎨 Design Services
Logo	GMD 350
Advanced Logo	GMD 500
Logo + Brand Guide	GMD 700
Flyer / Poster / Menu	GMD 400
Business Card	GMD 300
Certificate / ID / Invite	GMD 400
Resume / Invoice / Letterhead	GMD 300
Editable Templates (CV, Certs)	GMD 500

📍 Google / Business
Google Business Profile	GMD 300
GMB + Business Card	GMD 450
Proposal / Pricing Sheet	GMD 500
Monthly Maintenance	GMD 300

📲 Social Media
Profile Picture + Banner	GMD 400
IG/WhatsApp Setup	GMD 250
Posts / Story Covers	GMD 449
Posts Templates	GMD 549

📚 Documents & Students
Study Notes / Timetables	GMD 250–300
Smart Money Tracker	GMD 500
Student ID Design	GMD 350

🎞️ Video & Content
Basic Ad Video	GMD 750
Video Editing	GMD 550 for < 20mins
Logo Animation	GMD 1,000
Promo Reel (IG/FB)	GMD 500-700

📦 Premium
Premium Website	GMD 12,499
Premium Logo	GMD 600
Premium Graphic Designing	GMD 1,500
Premium Custom Shirt Designing	GMD 1000
Premium Custom Shirt Printing	GMD 700 per 1
Premium Combo	GMD 19,999

Website: https://mirionx.great-site.net
WhatsApp: +220 369 6023
"""

prompt = f"Answer the user's question based on MirionX Agency info:\n{mirionx_info}\nUser: {input_msg}\nBot:"
response = model.generate(prompt, max_tokens=200)

print(response)
