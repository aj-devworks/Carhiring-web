````markdown
# AzamCars

A full-stack car rental platform. Clients browse vehicles, book dates, pay with M-Pesa, sign the rental agreement online and collect their keys. Admins manage vehicles, prices and bookings.

**Live demo:** [add link after deploying]

## Features

**Clients**

- Browse cars, bikes, group and tourist vehicles
- Book a vehicle for chosen dates (the server calculates the price)
- Pay with M-Pesa (STK push)
- Read and sign the rental agreement online
- Track bookings in My Bookings

**Admins**

- Dashboard with vehicle, booking and revenue totals
- Add vehicles with photos, set daily prices, mark vehicles unavailable
- View all bookings with client and signature details

**Platform**

- JWT login with client and admin roles
- Double-booking protection with date-overlap checks
- Unpaid bookings expire after 15 minutes
- Payment status confirmed through M-Pesa's callback and a status query fallback

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, React Router, React Hook Form, Axios
- **Backend:** Flask, SQLAlchemy, Flask-Migrate, Flask-JWT-Extended, Marshmallow
- **Database:** PostgreSQL (Neon)
- **Payments:** Safaricom Daraja API (M-Pesa)

## Project Structure

```
carhirer/
├── Frontend/   React app (features, pages, components, api)
└── Backend/    Flask API (models, repositories, services, routes, schemas)
```

The backend is layered: routes handle HTTP, services hold business rules, repositories talk to the database.

## Getting Started

### Backend

```bash
cd Backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env        # then fill in your values
flask --app run db upgrade
python seed.py              # creates the admin account
python run.py
```

### Frontend

```bash
cd Frontend
npm install
cp .env.example .env        # set VITE_API_URL
npm run dev
```

The app runs at `http://localhost:5173` and the API at `http://127.0.0.1:5000`.

## Environment Variables

See `Backend/.env.example` and `Frontend/.env.example`. Never commit a real `.env` file.

## M-Pesa Testing

Payments use the Safaricom sandbox. Safaricom must reach your callback URL, so run a tunnel (for example `cloudflared tunnel --url http://localhost:5000`) and set `MPESA_CALLBACK_URL` to the tunnel link plus `/api/payments/callback`.

## Author

Abdinasir Osman Ibrahim: [GitHub](https://github.com/aj-devworks) · [LinkedIn](https://www.linkedin.com/in/abdinasir-osman-dev/)
````
