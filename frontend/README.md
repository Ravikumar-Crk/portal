# Smart Freshers Portal

An AI-powered, centralized campus directory and student onboarding portal. It consolidates class timetables, upcoming events, registrations, active clubs, announcements, and a faculty directory, complemented by a **Google Gemini AI Campus Assistant** floating chatbot.

---

## 🌟 Core Features

1. **AI Campus Assistant (RAG)**: Uses the Google Gemini API (with a local fallback) to answer queries about classes, venues, events, and registrations, utilizing active database context.
2. **Interactive Course Schedule**: Interactive weekly timetable showing subjects, timings, classrooms, and faculty.
3. **Personalized Club Recommender**: Matches student interests from their profile with club descriptions to recommend groups.
4. **Smart Event Manager**: Registration status tracking with automatic notification warnings.
5. **Real-time Notifications**: Alert system for registrations and portal activities.
6. **Role-Based Access Control (RBAC)**: Custom dashboard views for Students, Faculty, and Admin.
7. **Visually Stunning Interface**: Glassmorphic UI details, glowing gradients, responsive panels.

---

## 🛠️ Technology Stack

* **Frontend**: React 18 (CDN-compiled JSX via Babel), Tailwind CSS, Lucide Icons, Axios.
* **Backend**: Node-alternative Python 3 + Flask Server (serving both API and frontend static client from a single port).
* **Database**: SQLite (out-of-the-box local operation) & reference MySQL schema + seeds.
* **AI Integration**: Google Gemini 2.5 Flash API via REST.

---

## 📂 Folder Structure

```
c:\Users\hackathon\
├── backend/
│   ├── app.py                # Main Flask Server
│   ├── database.py           # Database connection wrappers
│   ├── init_db.py            # SQLite schema builder & data seeds
│   ├── requirements.txt      # Python dependencies
│   ├── schema.sql            # Reference MySQL schema script
│   └── seed.sql              # Reference MySQL seed data
├── frontend/
│   ├── index.html            # Main HTML client container
│   ├── app.js                # React SPA source code
│   └── assets/
│       └── poster.jpg        # AI-Generated Welcome Party Poster
├── .env.example              # Configuration variables template
└── README.md                 # Project guide
```

---

## 🚀 Quick Start (Local Setup)

### 1. Configure the Environment
Copy the example configuration to a new file named `.env`:
```bash
cp .env.example .env
```
Inside `.env`, you can add your `GEMINI_API_KEY` from Google AI Studio. If left blank, the portal will automatically fall back to its smart local rule-based chatbot responder.

### 2. Initialize the Database
Build the local SQL database and populate it with sample student, faculty, timetable, and event records:
```bash
python backend/init_db.py
```

### 3. Start the Web Server
Launch the Flask backend server:
```bash
python backend/app.py
```

The application will run at **`http://localhost:5000`**. Open this address in your browser.

---

## 🔑 Demo Login Credentials

For testing the role-based access control, use these seeded user profiles:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@college.edu` | `admin123` |
| **Student** | `student@college.edu` | `student123` |
| **Faculty Coordinator** | `sjenkins@college.edu` | `faculty123` |

---

## 🖼️ Welcome Poster Nano Banana Prompt

To regenerate or customize the welcome party poster, use the following prompt with the Nano Banana image generator:

> **Prompt:**
> *A vibrant, premium college Freshers Welcome Party poster. Clean modern abstract design with a dark theme and glowing neon gradient colors (violet, teal, pink). Features music visualizers, graduation cap icons, and party elements. Clear typography displaying: 'Freshers Welcome Party 2026', 'Ignite Your Journey', 'Date: July 25, 2026', 'Venue: Campus Main Auditorium', 'Activities: DJ Night, Talent Hunt, Food Trucks'. High-resolution, professional digital art.*

---

## 🌐 Production Live Deployment

To host this project on live environments:

### 1. MySQL Configuration
If you are deploying to a host that provides a MySQL database (e.g. AWS RDS, DigitalOcean Managed Database, or Clever Cloud):
1. Execute the raw SQL schema inside your database tool: [schema.sql](file:///c:/Users/hackathon/backend/schema.sql)
2. Execute the seed data inserts: [seed.sql](file:///c:/Users/hackathon/backend/seed.sql)
3. Modify the connection pool details in `backend/database.py` to point to your MySQL server using standard Python packages like `mysql-connector-python` or `pymysql`.

### 2. Live Hosting Platform (e.g., Render, Heroku)
1. Commit the code to a Git repository.
2. In your hosting platform panel, create a new **Web Service**.
3. Set the **Build Command** to:
   ```bash
   pip install -r backend/requirements.txt
   ```
4. Set the **Start Command** to:
   ```bash
   gunicorn --bind 0.0.0.0:$PORT --chdir backend app:app
   ```
5. Configure the environment variables (`JWT_SECRET`, `GEMINI_API_KEY`) in the host's settings panel.
