
# 📊 Automated Report Delivery (Google Sheets → Email with PDF)

This project is a **Google Apps Script** that automatically exports a specific sheet from Google Sheets as a **PDF file** and sends it via email.  
It is designed for weekly/monthly reports but can be customized for any purpose.

---

## ✨ Features
- 📑 Exports only the selected sheet (e.g., **Report**) into PDF  
- 📎 Automatically attaches the PDF to an email  
- 📝 HTML email body with formatted message  
- 🧩 Adds a **custom menu in Google Sheets** to manually send the report  
- ⏰ Can be extended with time-based triggers for full automation  

---

## 📂 Project Structure
```

automated-report-delivery/
├── Code.gs         # Google Apps Script code
├── README.md       # Project description
└── docs/           # Screenshots
├── sales.png
└── report.png

````

---

## 🚀 How It Works
1. 🔧 Open your Google Sheet  
2. ➡️ Go to **Extensions → Apps Script**  
3. 📋 Copy the code from `Code.gs`  
4. 🔄 Reload your Google Sheet → you will see a new menu item **Report → Send PDF**  
5. 📤 Click it, and the script will:  
   - Export the sheet **Report** as PDF  
   - Create an email with formatted HTML body  
   - Send the PDF to the configured email address  

---

## ⚙️ Setup
- ✏️ Change the recipient email in the script:
  ```javascript
  const recipient = "manager@example.com";
````

* ✔️ Make sure the sheet name in the code matches your target sheet (default: **Report**)
* 🎨 Adjust the email text if needed (replace the emoji 📊 or remove it)

---

## 🖼️ Screenshots

Example results:

![Sales Report](docs/sales.png)
![Generated PDF](docs/report.png)

---

## 🔮 Future Improvements

* ⏳ Add scheduling (e.g., every Monday at 9 AM) using Apps Script Triggers
* 👥 Support multiple recipients
* 🛠️ Customize PDF export options

---

## 📄 License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT).

```

---

Хочешь, я тебе ещё сделаю короткую **англоязычную шапку для GitHub-профиля** (1–2 предложения), чтобы этот и будущие проекты выглядели как единое портфолио?
```

