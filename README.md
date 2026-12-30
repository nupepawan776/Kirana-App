# Kirana-App
किराणा दुकान आणि घरपोच delivery app - WhatsApp वर ऑर्डर | Kirana grocery home delivery app

A static website (HTML, CSS, JavaScript). No install or server needed.

## Run
- **Computer:** unzip and double-click `index.html`.
- **Local server (to open on a phone on the same Wi-Fi):** `python3 -m http.server 8000`, then open `http://<computer-ip>:8000`.

## Publish free with GitHub Pages
1. Upload all files to the root of this repository.
2. Settings → Pages → Source: *Deploy from a branch* → `main`, `/ (root)` → Save.
3. After a minute or two: https://nupepawan776.github.io/Kirana-App/

## Edit your shop
Everything is in `config.js`: shop name, WhatsApp number (e.g. `91XXXXXXXXXX`), delivery charge, categories, products and prices.

## Files
`index.html` page · `styles.css` design · `app.js` cart, languages, WhatsApp · `config.js` your data

## Good to know
Orders are not stored anywhere: the customer must press Send in WhatsApp. Prices come from the customer's browser, so check the total before accepting an order.
