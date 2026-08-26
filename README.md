# AIS KRIM GORENG — Vanilla Web App

A modern customer ordering UI plus a staff order dashboard built with:
- HTML
- CSS
- Vanilla JavaScript
- localStorage for demo persistence

## Run
Open `index.html` in a browser.

## Demo flow
1. Customer chooses a flavour.
2. Add to cart.
3. Enter name + phone.
4. "Proceed to pay" creates an order.
5. Open **Staff Order Page**.
6. Employee advances: Received → Preparing → Ready → Completed.

## Important for production
This demo intentionally does not process real payments or share orders between different devices.

For a real business system, add:
- Backend API + database (e.g. Java/Spring Boot, Node.js, PHP/Laravel, etc.)
- Authentication for staff
- Real payment gateway (e.g. FPX / DuitNow / card through a supported provider)
- Server-side order validation
- Webhooks/payment verification
- Inventory and product management
- Customer order tracking
- HTTPS and deployment
