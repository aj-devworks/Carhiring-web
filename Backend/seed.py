import os
from app import create_app
from app.repositories import user_rep

app = create_app()

with app.app_context():
    email = os.getenv("ADMIN_EMAIL", "admin@omarraam.com")
    password = os.getenv("ADMIN_PASSWORD")

    if not password:
        print("Set ADMIN_PASSWORD in your .env file first.")
    elif user_rep.email_exists(email):
        print(f"Admin {email} already exists.")
    else:
        user_rep.create(
            full_name="OmarRaam Admin",
            email=email,
            phone="0700000000",
            password=password,
            role="admin",
        )
        print(f"Admin {email} created.")