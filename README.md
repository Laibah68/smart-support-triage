# Smart Support Triage System

## Overview
This project automates support tickets. Users submit tickets and the system assigns **category** and **priority** automatically using AI.

---

## Features
- **Backend (Django REST Framework)**
  - Ticket model: `title`, `description`, `category`, `priority`, `status`, `summary`
  - AI Logic:
    - "login/password/account" → category = Auth
    - >100 chars + "urgent/broken" → priority = High
  - JWT authentication for admin dashboard
  - JSON response wrapper
  - **Bonus:** OpenAI one-sentence summary

- **Frontend (React + Tailwind CSS)**
  - Ticket submission form
  - Dashboard shows tickets
  - High priority → red border + Critical badge
  - Real-time filter by category
  - Loader & Protected routes
  - **Bonus:** Delete ticket on double-click

---

## Setup

### Backend
```bash
cd backend
python -m venv venv
# Windows
venv\Scripts\activate
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Creat .env file in backend root and write the below line in it 

OPENAI_API_KEY=your_openai_api_key_here


### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Video Demo

Watch the video demo in this below link 
Google Drive Link:
https://drive.google.com/file/d/1XLqk-SX5JFTOcu9k_-HS3r7MJN4ONcVC/view?usp=sharing
