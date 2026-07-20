import sqlite3
import os
import hashlib
import secrets
from datetime import datetime

DB_PATH = os.path.join(os.path.dirname(__file__), 'database.db')

def hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    pw_hash = hashlib.pbkdf2_hmac(
        'sha256',
        password.encode('utf-8'),
        salt.encode('utf-8'),
        100000
    ).hex()
    return f"{salt}:{pw_hash}"

def init_db():
    print(f"Initializing database at: {DB_PATH}")
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    # Enable foreign keys
    cursor.execute("PRAGMA foreign_keys = ON;")

    # Drop tables if they exist (clean reset)
    tables = [
        'notifications', 'announcements', 'timetables', 'club_members', 
        'clubs', 'event_registrations', 'events', 'faculty', 'students', 'users'
    ]
    for table in tables:
        cursor.execute(f"DROP TABLE IF EXISTS {table};")

    # Create users table
    cursor.execute("""
    CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('student', 'faculty', 'admin')),
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
    """)

    # Create students table
    cursor.execute("""
    CREATE TABLE students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER UNIQUE NOT NULL,
        name TEXT NOT NULL,
        roll_no TEXT UNIQUE NOT NULL,
        department TEXT NOT NULL,
        semester TEXT NOT NULL,
        bio TEXT,
        interests TEXT,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
    """)

    # Create faculty table
    cursor.execute("""
    CREATE TABLE faculty (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER UNIQUE NOT NULL,
        name TEXT NOT NULL,
        department TEXT NOT NULL,
        designation TEXT NOT NULL,
        office_location TEXT NOT NULL,
        phone TEXT,
        email TEXT NOT NULL,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
    """)

    # Create events table
    cursor.execute("""
    CREATE TABLE events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        category TEXT NOT NULL,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        venue TEXT NOT NULL,
        coordinator_id INTEGER,
        image_url TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (coordinator_id) REFERENCES faculty(id) ON DELETE SET NULL
    );
    """)

    # Create event_registrations table
    cursor.execute("""
    CREATE TABLE event_registrations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        event_id INTEGER NOT NULL,
        student_id INTEGER NOT NULL,
        status TEXT NOT NULL CHECK(status IN ('registered', 'attended', 'cancelled')) DEFAULT 'registered',
        registered_at TEXT DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(event_id, student_id),
        FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
        FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
    );
    """)

    # Create clubs table
    cursor.execute("""
    CREATE TABLE clubs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT NOT NULL,
        category TEXT NOT NULL,
        coordinator_id INTEGER,
        FOREIGN KEY (coordinator_id) REFERENCES faculty(id) ON DELETE SET NULL
    );
    """)

    # Create club_members table
    cursor.execute("""
    CREATE TABLE club_members (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        club_id INTEGER NOT NULL,
        student_id INTEGER NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('member', 'lead')) DEFAULT 'member',
        joined_at TEXT DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(club_id, student_id),
        FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE,
        FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
    );
    """)

    # Create timetables table
    cursor.execute("""
    CREATE TABLE timetables (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        department TEXT NOT NULL,
        semester TEXT NOT NULL,
        day_of_week TEXT NOT NULL,
        subject TEXT NOT NULL,
        time_slot TEXT NOT NULL,
        room TEXT NOT NULL,
        faculty_id INTEGER,
        FOREIGN KEY (faculty_id) REFERENCES faculty(id) ON DELETE SET NULL
    );
    """)

    # Create announcements table
    cursor.execute("""
    CREATE TABLE announcements (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        category TEXT NOT NULL CHECK(category IN ('academic', 'event', 'club', 'general')),
        created_by INTEGER NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
    );
    """)

    # Create notifications table
    cursor.execute("""
    CREATE TABLE notifications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        is_read INTEGER DEFAULT 0 CHECK(is_read IN (0, 1)),
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
    """)

    # ------------------ SEEDING SAMPLE DATA ------------------

    # 1. Create Users
    admin_pw = hash_password("admin123")
    student_pw = hash_password("student123")
    student2_pw = hash_password("alice123")
    faculty_pw = hash_password("faculty123")
    faculty2_pw = hash_password("faculty2")
    faculty3_pw = hash_password("faculty3")

    users_data = [
        ("admin@college.edu", admin_pw, "admin"),
        ("student@college.edu", student_pw, "student"),
        ("alice@college.edu", student2_pw, "student"),
        ("sjenkins@college.edu", faculty_pw, "faculty"),
        ("rchen@college.edu", faculty2_pw, "faculty"),
        ("ewatson@college.edu", faculty3_pw, "faculty")
    ]

    cursor.executemany("INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?);", users_data)
    conn.commit()

    # Get user IDs
    cursor.execute("SELECT id, email FROM users;")
    user_ids = {email: uid for uid, email in cursor.fetchall()}

    # 2. Seed Faculty
    faculty_data = [
        (user_ids["sjenkins@college.edu"], "Dr. Sarah Jenkins", "Computer Science", "Professor & Head", "Block A - Room 302", "9876543210", "sjenkins@college.edu"),
        (user_ids["rchen@college.edu"], "Dr. Robert Chen", "Electronics & Comm", "Associate Professor", "Block B - Room 104", "9876543211", "rchen@college.edu"),
        (user_ids["ewatson@college.edu"], "Prof. Emily Watson", "Mechanical Eng", "Assistant Professor", "Block C - Room 205", "9876543212", "ewatson@college.edu")
    ]
    cursor.executemany("INSERT INTO faculty (user_id, name, department, designation, office_location, phone, email) VALUES (?, ?, ?, ?, ?, ?, ?);", faculty_data)
    conn.commit()

    # Get faculty IDs
    cursor.execute("SELECT id, name FROM faculty;")
    fac_ids = {name: fid for fid, name in cursor.fetchall()}

    # 3. Seed Students
    student_data = [
        (user_ids["student@college.edu"], "John Doe", "CS1012026", "Computer Science", "1st Semester", "Passionate about coding, AI, and competitive programming.", "coding,AI,hackathons,chess"),
        (user_ids["alice@college.edu"], "Alice Smith", "CS1022026", "Computer Science", "1st Semester", "Design enthusiast, reader, and creative writer.", "ui/ux,reading,art,design")
    ]
    cursor.executemany("INSERT INTO students (user_id, name, roll_no, department, semester, bio, interests) VALUES (?, ?, ?, ?, ?, ?, ?);", student_data)
    conn.commit()

    # Get student IDs
    cursor.execute("SELECT id, name FROM students;")
    stud_ids = {name: sid for sid, name in cursor.fetchall()}

    # 4. Seed Clubs
    clubs_data = [
        ("ByteCraft", "The coding and software development club of the campus. We organize hackathons, dev workshops, and open source projects.", "Technical", fac_ids["Dr. Sarah Jenkins"]),
        ("Electra", "Robotics, IoT, and embedded systems club. Design smart hardware projects, participate in drone racing and robot combats.", "Technical", fac_ids["Dr. Robert Chen"]),
        ("Zenith", "The ultimate arts, literature, and dramatics society. Promoting self-expression, theatre, poetry, and graphic designs.", "Cultural", fac_ids["Prof. Emily Watson"])
    ]
    cursor.executemany("INSERT INTO clubs (name, description, category, coordinator_id) VALUES (?, ?, ?, ?);", clubs_data)
    conn.commit()

    # Get club IDs
    cursor.execute("SELECT id, name FROM clubs;")
    club_ids = {name: cid for cid, name in cursor.fetchall()}

    # Seed Club Members
    club_members_data = [
        (club_ids["ByteCraft"], stud_ids["John Doe"], "lead"),
        (club_ids["ByteCraft"], stud_ids["Alice Smith"], "member"),
        (club_ids["Zenith"], stud_ids["Alice Smith"], "lead")
    ]
    cursor.executemany("INSERT INTO club_members (club_id, student_id, role) VALUES (?, ?, ?);", club_members_data)
    conn.commit()

    # 5. Seed Events (including Freshers Poster!)
    events_data = [
        ("Freshers Welcome Party 2026", "Welcome to the new academic year! Join us for a grand night of live DJ music, talent showcase, food trucks, and networking with seniors.", "Cultural", "2026-07-25", "17:00", "Campus Main Auditorium", fac_ids["Prof. Emily Watson"], "/assets/poster.jpg"),
        ("ByteCraft Code-A-Thon 2026", "A 24-hour sprint challenge for freshmen to build creative projects. Team up, solve real-world problems, and win awesome tech prizes.", "Technical", "2026-08-05", "09:00", "Computer Science Lab 4", fac_ids["Dr. Sarah Jenkins"], "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800"),
        ("Introduction to Arduino & IoT", "A hands-on coding workshop on microcontrollers, sensors, and basic circuits. No prior hardware experience required.", "Technical", "2026-08-12", "14:00", "Robotics Laboratory (Block B)", fac_ids["Dr. Robert Chen"], "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800")
    ]
    cursor.executemany("INSERT INTO events (title, description, category, date, time, venue, coordinator_id, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?);", events_data)
    conn.commit()

    # Get event IDs
    cursor.execute("SELECT id, title FROM events;")
    event_ids = {title: eid for eid, title in cursor.fetchall()}

    # Seed Event Registrations
    registrations_data = [
        (event_ids["Freshers Welcome Party 2026"], stud_ids["John Doe"], "registered"),
        (event_ids["Freshers Welcome Party 2026"], stud_ids["Alice Smith"], "registered"),
        (event_ids["ByteCraft Code-A-Thon 2026"], stud_ids["John Doe"], "registered")
    ]
    cursor.executemany("INSERT INTO event_registrations (event_id, student_id, status) VALUES (?, ?, ?);", registrations_data)
    conn.commit()

    # 6. Seed Timetable (Computer Science - 1st Semester)
    timetable_data = [
        # Monday
        ("Computer Science", "1st Semester", "Monday", "Applied Mathematics", "09:00 - 10:00", "Room 101", fac_ids["Dr. Robert Chen"]),
        ("Computer Science", "1st Semester", "Monday", "Intro to Programming", "10:15 - 11:15", "CS Lab 1", fac_ids["Dr. Sarah Jenkins"]),
        ("Computer Science", "1st Semester", "Monday", "Professional English", "11:30 - 12:30", "Room 102", fac_ids["Prof. Emily Watson"]),
        # Tuesday
        ("Computer Science", "1st Semester", "Tuesday", "Digital Electronics", "09:00 - 10:00", "Room 103", fac_ids["Dr. Robert Chen"]),
        ("Computer Science", "1st Semester", "Tuesday", "Intro to Programming", "10:15 - 11:15", "CS Lab 1", fac_ids["Dr. Sarah Jenkins"]),
        ("Computer Science", "1st Semester", "Tuesday", "Physics Laboratory", "14:00 - 16:00", "Block D Lab", fac_ids["Dr. Robert Chen"]),
        # Wednesday
        ("Computer Science", "1st Semester", "Wednesday", "Applied Mathematics", "09:00 - 10:00", "Room 101", fac_ids["Dr. Robert Chen"]),
        ("Computer Science", "1st Semester", "Wednesday", "Professional English", "10:15 - 11:15", "Room 102", fac_ids["Prof. Emily Watson"]),
        ("Computer Science", "1st Semester", "Wednesday", "Environmental Science", "11:30 - 12:30", "Room 101", fac_ids["Dr. Sarah Jenkins"]),
        # Thursday
        ("Computer Science", "1st Semester", "Thursday", "Digital Electronics", "09:00 - 10:00", "Room 103", fac_ids["Dr. Robert Chen"]),
        ("Computer Science", "1st Semester", "Thursday", "Intro to Programming", "10:15 - 11:15", "CS Lab 1", fac_ids["Dr. Sarah Jenkins"]),
        ("Computer Science", "1st Semester", "Thursday", "Programming Lab", "14:00 - 16:00", "CS Lab 1", fac_ids["Dr. Sarah Jenkins"]),
        # Friday
        ("Computer Science", "1st Semester", "Friday", "Environmental Science", "09:00 - 10:00", "Room 101", fac_ids["Dr. Sarah Jenkins"]),
        ("Computer Science", "1st Semester", "Friday", "Applied Mathematics", "10:15 - 11:15", "Room 101", fac_ids["Dr. Robert Chen"]),
        ("Computer Science", "1st Semester", "Friday", "Professional English", "11:30 - 12:30", "Room 102", fac_ids["Prof. Emily Watson"])
    ]
    cursor.executemany("INSERT INTO timetables (department, semester, day_of_week, subject, time_slot, room, faculty_id) VALUES (?, ?, ?, ?, ?, ?, ?);", timetable_data)
    conn.commit()

    # 7. Seed Announcements
    announcements_data = [
        ("Welcome to College, Freshers!", "We are thrilled to welcome the Class of 2026! Get ready for an exciting academic and co-curricular journey. Don't forget to complete your enrollment registration.", "general", user_ids["admin@college.edu"]),
        ("Freshers Welcome Party Poster Released!", "The theme and design for the Freshers Welcome Party 2026 are out. Check the events section to view the visual poster, details, and sign up!", "event", user_ids["admin@college.edu"]),
        ("ByteCraft Coding Club Open for Registrations", "Want to learn coding, build web apps, and participate in hackathons? Register for ByteCraft by exploring the Clubs Discovery tab.", "club", user_ids["sjenkins@college.edu"])
    ]
    cursor.executemany("INSERT INTO announcements (title, content, category, created_by) VALUES (?, ?, ?, ?);", announcements_data)
    conn.commit()

    # 8. Seed Notifications
    notifications_data = [
        (user_ids["student@college.edu"], "Welcome to Smart Freshers Portal", "Start exploring your class timetables, register for events, and chat with our Gemini AI helper!", 0),
        (user_ids["student@college.edu"], "Event Registration Confirmed", "You are registered for the 'Freshers Welcome Party 2026' on July 25. See you there!", 1),
        (user_ids["alice@college.edu"], "Welcome to Smart Freshers Portal", "Your profile has been created successfully. Explore events and clubs now!", 0)
    ]
    cursor.executemany("INSERT INTO notifications (user_id, title, content, is_read) VALUES (?, ?, ?, ?);", notifications_data)
    conn.commit()

    print("Database seeding completed successfully.")
    conn.close()

if __name__ == '__main__':
    init_db()
