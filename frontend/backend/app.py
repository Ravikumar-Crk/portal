import os
import datetime
import hashlib
import secrets
import urllib.request
import json
from functools import wraps
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import jwt

# Import database helpers
from database import query_db, execute_db, get_db_connection

app = Flask(__name__, static_folder='../frontend', static_url_path='')
CORS(app)

SECRET_KEY = os.environ.get("JWT_SECRET", "smart-freshers-secret-key-998877")

# Password Hashing Helpers
def hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    pw_hash = hashlib.pbkdf2_hmac(
        'sha256',
        password.encode('utf-8'),
        salt.encode('utf-8'),
        100000
    ).hex()
    return f"{salt}:{pw_hash}"

def verify_password(password: str, hashed_pw: str) -> bool:
    try:
        salt, pw_hash = hashed_pw.split(':')
        test_hash = hashlib.pbkdf2_hmac(
            'sha256',
            password.encode('utf-8'),
            salt.encode('utf-8'),
            100000
        ).hex()
        return secrets.compare_digest(pw_hash, test_hash)
    except Exception:
        return False

# JWT Token Helper
def encode_auth_token(user_id, role, email):
    try:
        payload = {
            'exp': datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(days=1),
            'iat': datetime.datetime.now(datetime.timezone.utc),
            'sub': user_id,
            'role': role,
            'email': email
        }
        return jwt.encode(payload, SECRET_KEY, algorithm='HS256')
    except Exception as e:
        return str(e)

def decode_auth_token(auth_token):
    try:
        payload = jwt.decode(auth_token, SECRET_KEY, algorithms=['HS256'])
        return payload
    except jwt.ExpiredSignatureError:
        return 'Signature expired. Please log in again.'
    except jwt.InvalidTokenError:
        return 'Invalid token. Please log in again.'

# Decorator for JWT authentication
def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        if 'Authorization' in request.headers:
            auth_header = request.headers['Authorization']
            if auth_header.startswith("Bearer "):
                token = auth_header.split(" ")[1]
        
        if not token:
            return jsonify({'message': 'Authorization token is missing!'}), 401
        
        data = decode_auth_token(token)
        if isinstance(data, str):
            return jsonify({'message': data}), 401
        
        request.user = data
        return f(*args, **kwargs)
    return decorated

# Decorator for role validation
def require_role(roles):
    if isinstance(roles, str):
        roles = [roles]
    def decorator(f):
        @wraps(f)
        def decorated(*args, **kwargs):
            if not hasattr(request, 'user') or request.user['role'] not in roles:
                return jsonify({'message': 'Access forbidden: Insufficient permissions!'}), 403
            return f(*args, **kwargs)
        return decorated
    return decorator

# Serve Frontend static assets
@app.route('/')
def index():
    return send_from_directory(app.static_folder, 'index.html')

# ----------------- AUTHENTICATION API -----------------

@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    role = data.get('role', 'student')
    name = data.get('name')
    
    if not email or not password or not name:
        return jsonify({'message': 'Email, password, and name are required!'}), 400
        
    if role not in ['student', 'faculty']:
        return jsonify({'message': 'Invalid role! Only student and faculty registration is allowed.'}), 400

    # Check if user exists
    existing = query_db("SELECT id FROM users WHERE email = ?;", (email,), one=True)
    if existing:
        return jsonify({'message': 'A user with this email already exists!'}), 400

    # Insert user within database transaction to prevent orphan records on failure
    pw_hash = hash_password(password)
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute("BEGIN TRANSACTION;")
        
        # Insert main user credentials
        cursor.execute("INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?);", (email, pw_hash, role))
        user_id = cursor.lastrowid
        
        if role == 'student':
            roll_no = data.get('roll_no')
            # Handle empty roll number field by auto-generating a unique identifier
            if not roll_no or not roll_no.strip():
                roll_no = f"STU{secrets.token_hex(4).upper()}"
            department = data.get('department', 'Computer Science')
            semester = data.get('semester', '1st Semester')
            bio = data.get('bio', '')
            interests = data.get('interests', '')
            
            cursor.execute(
                "INSERT INTO students (user_id, name, roll_no, department, semester, bio, interests) VALUES (?, ?, ?, ?, ?, ?, ?);",
                (user_id, name, roll_no, department, semester, bio, interests)
            )
            
            # Send welcome notification
            cursor.execute(
                "INSERT INTO notifications (user_id, title, content) VALUES (?, ?, ?);",
                (user_id, "Welcome to Smart Freshers Portal", "Start exploring timetables, events, and clubs, or ask Gemini AI chatbot anything!")
            )
        
        elif role == 'faculty':
            department = data.get('department', 'Computer Science')
            designation = data.get('designation', 'Assistant Professor')
            office_location = data.get('office_location', 'Block A')
            phone = data.get('phone', '')
            cursor.execute(
                "INSERT INTO faculty (user_id, name, department, designation, office_location, phone, email) VALUES (?, ?, ?, ?, ?, ?, ?);",
                (user_id, name, department, designation, office_location, phone, email)
            )
            
        conn.commit()
        return jsonify({'message': 'Registration successful! You can now log in.'}), 201
    except Exception as e:
        conn.rollback()
        err_msg = str(e)
        if "UNIQUE constraint failed" in err_msg:
            if "students.roll_no" in err_msg:
                return jsonify({'message': 'Registration failed: This Roll Number is already registered!'}), 400
            elif "users.email" in err_msg:
                return jsonify({'message': 'Registration failed: A user with this email already exists!'}), 400
        return jsonify({'message': f'Registration failed: {err_msg}'}), 500
    finally:
        conn.close()

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')
    
    if not email or not password:
        return jsonify({'message': 'Email and password are required!'}), 400
        
    user = query_db("SELECT * FROM users WHERE email = ?;", (email,), one=True)
    if not user or not verify_password(password, user['password_hash']):
        return jsonify({'message': 'Invalid email or password!'}), 401
        
    # Get user profile details
    name = "User"
    profile_id = None
    if user['role'] == 'student':
        student = query_db("SELECT id, name FROM students WHERE user_id = ?;", (user['id'],), one=True)
        if student:
            name = student['name']
            profile_id = student['id']
    elif user['role'] == 'faculty':
        faculty = query_db("SELECT id, name FROM faculty WHERE user_id = ?;", (user['id'],), one=True)
        if faculty:
            name = faculty['name']
            profile_id = faculty['id']
    else:
        name = "Administrator"
        profile_id = user['id']
        
    token = encode_auth_token(user['id'], user['role'], user['email'])
    return jsonify({
        'token': token,
        'user': {
            'id': user['id'],
            'email': user['email'],
            'role': user['role'],
            'name': name,
            'profile_id': profile_id
        }
    })

@app.route('/api/auth/me', methods=['GET'])
@token_required
def get_me():
    user_id = request.user['sub']
    role = request.user['role']
    
    user = query_db("SELECT id, email, role, created_at FROM users WHERE id = ?;", (user_id,), one=True)
    if not user:
        return jsonify({'message': 'User not found!'}), 404
        
    profile = None
    if role == 'student':
        profile = query_db("SELECT * FROM students WHERE user_id = ?;", (user_id,), one=True)
    elif role == 'faculty':
        profile = query_db("SELECT * FROM faculty WHERE user_id = ?;", (user_id,), one=True)
        
    return jsonify({
        'user': user,
        'profile': profile
    })

# ----------------- EVENTS API -----------------

@app.route('/api/events', methods=['GET'])
def get_events():
    search = request.args.get('search', '')
    category = request.args.get('category', '')
    
    query = """
        SELECT e.*, f.name as coordinator_name, f.email as coordinator_email 
        FROM events e 
        LEFT JOIN faculty f ON e.coordinator_id = f.id
        WHERE 1=1
    """
    params = []
    
    if search:
        query += " AND (e.title LIKE ? OR e.description LIKE ? OR e.venue LIKE ?)"
        search_param = f"%{search}%"
        params.extend([search_param, search_param, search_param])
        
    if category:
        query += " AND e.category = ?"
        params.append(category)
        
    query += " ORDER BY e.date ASC"
    
    events = query_db(query, params)
    return jsonify(events)

@app.route('/api/events/<int:event_id>', methods=['GET'])
def get_event_detail(event_id):
    event = query_db("""
        SELECT e.*, f.name as coordinator_name, f.email as coordinator_email 
        FROM events e 
        LEFT JOIN faculty f ON e.coordinator_id = f.id 
        WHERE e.id = ?;
    """, (event_id,), one=True)
    
    if not event:
        return jsonify({'message': 'Event not found!'}), 404
        
    # Get total registrations count
    reg_count = query_db("SELECT COUNT(*) as count FROM event_registrations WHERE event_id = ? AND status = 'registered';", (event_id,), one=True)
    event_dict = dict(event)
    event_dict['registrations_count'] = reg_count['count'] if reg_count else 0
    
    return jsonify(event_dict)

@app.route('/api/events', methods=['POST'])
@token_required
@require_role(['admin', 'faculty'])
def create_event():
    data = request.get_json()
    title = data.get('title')
    description = data.get('description')
    category = data.get('category')
    date = data.get('date')
    time = data.get('time')
    venue = data.get('venue')
    coordinator_id = data.get('coordinator_id')
    image_url = data.get('image_url', '/assets/poster.jpg')
    
    if not title or not description or not category or not date or not time or not venue:
        return jsonify({'message': 'All event fields are required!'}), 400
        
    try:
        event_id = execute_db(
            "INSERT INTO events (title, description, category, date, time, venue, coordinator_id, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?);",
            (title, description, category, date, time, venue, coordinator_id, image_url)
        )
        
        # Notify all students of the new event
        students = query_db("SELECT user_id FROM students;")
        for stu in students:
            execute_db("INSERT INTO notifications (user_id, title, content) VALUES (?, ?, ?);",
                       (stu['user_id'], "New Campus Event Announcement", f"A new event '{title}' has been scheduled for {date} at {venue}. Register now!"))
                       
        return jsonify({'message': 'Event created successfully!', 'event_id': event_id}), 201
    except Exception as e:
        return jsonify({'message': f'Failed to create event: {str(e)}'}), 500

@app.route('/api/events/<int:event_id>', methods=['PUT'])
@token_required
@require_role(['admin', 'faculty'])
def update_event(event_id):
    data = request.get_json()
    title = data.get('title')
    description = data.get('description')
    category = data.get('category')
    date = data.get('date')
    time = data.get('time')
    venue = data.get('venue')
    coordinator_id = data.get('coordinator_id')
    image_url = data.get('image_url')
    
    existing = query_db("SELECT id FROM events WHERE id = ?;", (event_id,), one=True)
    if not existing:
        return jsonify({'message': 'Event not found!'}), 404
        
    try:
        execute_db(
            "UPDATE events SET title=?, description=?, category=?, date=?, time=?, venue=?, coordinator_id=?, image_url=? WHERE id=?;",
            (title, description, category, date, time, venue, coordinator_id, image_url, event_id)
        )
        return jsonify({'message': 'Event updated successfully!'})
    except Exception as e:
        return jsonify({'message': f'Failed to update event: {str(e)}'}), 500

@app.route('/api/events/<int:event_id>', methods=['DELETE'])
@token_required
@require_role(['admin', 'faculty'])
def delete_event(event_id):
    existing = query_db("SELECT id, title FROM events WHERE id = ?;", (event_id,), one=True)
    if not existing:
        return jsonify({'message': 'Event not found!'}), 404
        
    execute_db("DELETE FROM events WHERE id = ?;", (event_id,))
    return jsonify({'message': f"Event '{existing['title']}' deleted successfully!"})

@app.route('/api/events/<int:event_id>/register', methods=['POST'])
@token_required
@require_role('student')
def register_for_event(event_id):
    user_id = request.user['sub']
    
    # Get student ID
    student = query_db("SELECT id FROM students WHERE user_id = ?;", (user_id,), one=True)
    if not student:
        return jsonify({'message': 'Student profile not found!'}), 404
        
    event = query_db("SELECT id, title FROM events WHERE id = ?;", (event_id,), one=True)
    if not event:
        return jsonify({'message': 'Event not found!'}), 404
        
    # Check if already registered
    existing = query_db("SELECT id FROM event_registrations WHERE event_id = ? AND student_id = ?;", (event_id, student['id']), one=True)
    if existing:
        return jsonify({'message': 'You are already registered for this event!'}), 400
        
    try:
        execute_db("INSERT INTO event_registrations (event_id, student_id, status) VALUES (?, ?, 'registered');", (event_id, student['id']))
        execute_db("INSERT INTO notifications (user_id, title, content) VALUES (?, ?, ?);",
                   (user_id, "Registration Successful", f"You have registered for the event '{event['title']}' successfully."))
        return jsonify({'message': 'Registered successfully!'}), 201
    except Exception as e:
        return jsonify({'message': f'Registration failed: {str(e)}'}), 500

@app.route('/api/events/<int:event_id>/register', methods=['DELETE'])
@token_required
@require_role('student')
def cancel_event_registration(event_id):
    user_id = request.user['sub']
    student = query_db("SELECT id FROM students WHERE user_id = ?;", (user_id,), one=True)
    if not student:
        return jsonify({'message': 'Student profile not found!'}), 404
        
    existing = query_db("SELECT id FROM event_registrations WHERE event_id = ? AND student_id = ?;", (event_id, student['id']), one=True)
    if not existing:
        return jsonify({'message': 'Registration not found!'}), 404
        
    execute_db("DELETE FROM event_registrations WHERE event_id = ? AND student_id = ?;", (event_id, student['id']))
    return jsonify({'message': 'Registration cancelled successfully!'})

@app.route('/api/students/registrations', methods=['GET'])
@token_required
@require_role('student')
def get_my_registrations():
    user_id = request.user['sub']
    student = query_db("SELECT id FROM students WHERE user_id = ?;", (user_id,), one=True)
    if not student:
        return jsonify([])
        
    registrations = query_db("""
        SELECT er.id as registration_id, er.status, er.registered_at, e.* 
        FROM event_registrations er
        JOIN events e ON er.event_id = e.id
        WHERE er.student_id = ?;
    """, (student['id'],))
    return jsonify(registrations)

# ----------------- CLUBS API -----------------

@app.route('/api/clubs', methods=['GET'])
def get_clubs():
    search = request.args.get('search', '')
    category = request.args.get('category', '')
    
    query = """
        SELECT c.*, f.name as coordinator_name, f.email as coordinator_email
        FROM clubs c
        LEFT JOIN faculty f ON c.coordinator_id = f.id
        WHERE 1=1
    """
    params = []
    
    if search:
        query += " AND (c.name LIKE ? OR c.description LIKE ?)"
        search_param = f"%{search}%"
        params.extend([search_param, search_param])
        
    if category:
        query += " AND c.category = ?"
        params.append(category)
        
    clubs = query_db(query, params)
    return jsonify(clubs)

@app.route('/api/clubs/<int:club_id>', methods=['GET'])
def get_club_detail(club_id):
    club = query_db("""
        SELECT c.*, f.name as coordinator_name, f.email as coordinator_email
        FROM clubs c
        LEFT JOIN faculty f ON c.coordinator_id = f.id
        WHERE c.id = ?;
    """, (club_id,), one=True)
    
    if not club:
        return jsonify({'message': 'Club not found!'}), 404
        
    # Get members count
    m_count = query_db("SELECT COUNT(*) as count FROM club_members WHERE club_id = ?;", (club_id,), one=True)
    club_dict = dict(club)
    club_dict['members_count'] = m_count['count'] if m_count else 0
    
    return jsonify(club_dict)

@app.route('/api/clubs', methods=['POST'])
@token_required
@require_role('admin')
def create_club():
    data = request.get_json()
    name = data.get('name')
    description = data.get('description')
    category = data.get('category')
    coordinator_id = data.get('coordinator_id')
    
    if not name or not description or not category:
        return jsonify({'message': 'Name, description, and category are required!'}), 400
        
    try:
        club_id = execute_db(
            "INSERT INTO clubs (name, description, category, coordinator_id) VALUES (?, ?, ?, ?);",
            (name, description, category, coordinator_id)
        )
        return jsonify({'message': 'Club created successfully!', 'club_id': club_id}), 201
    except Exception as e:
        return jsonify({'message': f'Failed to create club: {str(e)}'}), 500

@app.route('/api/clubs/<int:club_id>', methods=['PUT'])
@token_required
@require_role('admin')
def update_club(club_id):
    data = request.get_json()
    name = data.get('name')
    description = data.get('description')
    category = data.get('category')
    coordinator_id = data.get('coordinator_id')
    
    existing = query_db("SELECT id FROM clubs WHERE id = ?;", (club_id,), one=True)
    if not existing:
        return jsonify({'message': 'Club not found!'}), 404
        
    try:
        execute_db("UPDATE clubs SET name=?, description=?, category=?, coordinator_id=? WHERE id=?;",
                   (name, description, category, coordinator_id, club_id))
        return jsonify({'message': 'Club updated successfully!'})
    except Exception as e:
        return jsonify({'message': f'Failed to update club: {str(e)}'}), 500

@app.route('/api/clubs/<int:club_id>', methods=['DELETE'])
@token_required
@require_role('admin')
def delete_club(club_id):
    existing = query_db("SELECT id, name FROM clubs WHERE id = ?;", (club_id,), one=True)
    if not existing:
        return jsonify({'message': 'Club not found!'}), 404
        
    execute_db("DELETE FROM clubs WHERE id = ?;", (club_id,))
    return jsonify({'message': f"Club '{existing['name']}' deleted successfully!"})

@app.route('/api/clubs/<int:club_id>/join', methods=['POST'])
@token_required
@require_role('student')
def join_club(club_id):
    user_id = request.user['sub']
    student = query_db("SELECT id FROM students WHERE user_id = ?;", (user_id,), one=True)
    if not student:
        return jsonify({'message': 'Student profile not found!'}), 404
        
    club = query_db("SELECT id, name FROM clubs WHERE id = ?;", (club_id,), one=True)
    if not club:
        return jsonify({'message': 'Club not found!'}), 404
        
    # Check if already a member
    existing = query_db("SELECT id FROM club_members WHERE club_id = ? AND student_id = ?;", (club_id, student['id']), one=True)
    if existing:
        return jsonify({'message': 'You are already a member of this club!'}), 400
        
    try:
        execute_db("INSERT INTO club_members (club_id, student_id, role) VALUES (?, ?, 'member');", (club_id, student['id']))
        execute_db("INSERT INTO notifications (user_id, title, content) VALUES (?, ?, ?);",
                   (user_id, "Welcome to Club!", f"You joined the club '{club['name']}' successfully."))
        return jsonify({'message': 'Joined club successfully!'}), 201
    except Exception as e:
        return jsonify({'message': f'Failed to join club: {str(e)}'}), 500

@app.route('/api/clubs/<int:club_id>/leave', methods=['POST'])
@token_required
@require_role('student')
def leave_club(club_id):
    user_id = request.user['sub']
    student = query_db("SELECT id FROM students WHERE user_id = ?;", (user_id,), one=True)
    if not student:
        return jsonify({'message': 'Student profile not found!'}), 404
        
    existing = query_db("SELECT id FROM club_members WHERE club_id = ? AND student_id = ?;", (club_id, student['id']), one=True)
    if not existing:
        return jsonify({'message': 'You are not a member of this club!'}), 400
        
    execute_db("DELETE FROM club_members WHERE club_id = ? AND student_id = ?;", (club_id, student['id']))
    return jsonify({'message': 'Left club successfully!'})

@app.route('/api/students/clubs', methods=['GET'])
@token_required
@require_role('student')
def get_my_clubs():
    user_id = request.user['sub']
    student = query_db("SELECT id FROM students WHERE user_id = ?;", (user_id,), one=True)
    if not student:
        return jsonify([])
        
    my_clubs = query_db("""
        SELECT c.*, cm.role as member_role, cm.joined_at 
        FROM club_members cm 
        JOIN clubs c ON cm.club_id = c.id 
        WHERE cm.student_id = ?;
    """, (student['id'],))
    return jsonify(my_clubs)

# ----------------- TIMETABLE API -----------------

@app.route('/api/timetable', methods=['GET'])
def get_timetable():
    department = request.args.get('department', 'Computer Science')
    semester = request.args.get('semester', '1st Semester')
    
    timetable = query_db("""
        SELECT t.*, f.name as faculty_name 
        FROM timetables t
        LEFT JOIN faculty f ON t.faculty_id = f.id
        WHERE t.department = ? AND t.semester = ?
        ORDER BY 
            CASE t.day_of_week
                WHEN 'Monday' THEN 1
                WHEN 'Tuesday' THEN 2
                WHEN 'Wednesday' THEN 3
                WHEN 'Thursday' THEN 4
                WHEN 'Friday' THEN 5
                ELSE 6
            END, t.time_slot ASC;
    """, (department, semester))
    
    return jsonify(timetable)

@app.route('/api/timetable', methods=['POST'])
@token_required
@require_role('admin')
def create_timetable_entry():
    data = request.get_json()
    department = data.get('department')
    semester = data.get('semester')
    day_of_week = data.get('day_of_week')
    subject = data.get('subject')
    time_slot = data.get('time_slot')
    room = data.get('room')
    faculty_id = data.get('faculty_id')
    
    if not department or not semester or not day_of_week or not subject or not time_slot or not room:
        return jsonify({'message': 'All timetable fields are required!'}), 400
        
    try:
        entry_id = execute_db(
            "INSERT INTO timetables (department, semester, day_of_week, subject, time_slot, room, faculty_id) VALUES (?, ?, ?, ?, ?, ?, ?);",
            (department, semester, day_of_week, subject, time_slot, room, faculty_id)
        )
        return jsonify({'message': 'Timetable entry added successfully!', 'entry_id': entry_id}), 201
    except Exception as e:
        return jsonify({'message': f'Failed to add entry: {str(e)}'}), 500

@app.route('/api/timetable/<int:entry_id>', methods=['DELETE'])
@token_required
@require_role('admin')
def delete_timetable_entry(entry_id):
    existing = query_db("SELECT id FROM timetables WHERE id = ?;", (entry_id,), one=True)
    if not existing:
        return jsonify({'message': 'Entry not found!'}), 404
        
    execute_db("DELETE FROM timetables WHERE id = ?;", (entry_id,))
    return jsonify({'message': 'Timetable entry deleted successfully!'})

# ----------------- FACULTY API -----------------

@app.route('/api/faculty', methods=['GET'])
def get_faculty_directory():
    search = request.args.get('search', '')
    department = request.args.get('department', '')
    
    query = "SELECT * FROM faculty WHERE 1=1"
    params = []
    
    if search:
        query += " AND (name LIKE ? OR designation LIKE ?)"
        search_param = f"%{search}%"
        params.extend([search_param, search_param])
        
    if department:
        query += " AND department = ?"
        params.append(department)
        
    query += " ORDER BY name ASC"
    
    faculty = query_db(query, params)
    return jsonify(faculty)

# ----------------- ANNOUNCEMENTS API -----------------

@app.route('/api/announcements', methods=['GET'])
def get_announcements():
    category = request.args.get('category', '')
    
    query = """
        SELECT a.*, u.email as author_email,
        CASE 
            WHEN u.role = 'faculty' THEN (SELECT name FROM faculty WHERE user_id = u.id)
            WHEN u.role = 'admin' THEN 'Administrator'
            ELSE 'Campus'
        END as author_name
        FROM announcements a
        JOIN users u ON a.created_by = u.id
    """
    params = []
    
    if category:
        query += " WHERE a.category = ?"
        params.append(category)
        
    query += " ORDER BY a.created_at DESC"
    
    announcements = query_db(query, params)
    return jsonify(announcements)

@app.route('/api/announcements', methods=['POST'])
@token_required
@require_role(['admin', 'faculty'])
def create_announcement():
    data = request.get_json()
    title = data.get('title')
    content = data.get('content')
    category = data.get('category', 'general')
    user_id = request.user['sub']
    
    if not title or not content:
        return jsonify({'message': 'Title and content are required!'}), 400
        
    try:
        ann_id = execute_db(
            "INSERT INTO announcements (title, content, category, created_by) VALUES (?, ?, ?, ?);",
            (title, content, category, user_id)
        )
        
        # Notify all students
        students = query_db("SELECT user_id FROM students;")
        for stu in students:
            execute_db("INSERT INTO notifications (user_id, title, content) VALUES (?, ?, ?);",
                       (stu['user_id'], f"New Announcement: {title}", content[:100] + "..."))
                       
        return jsonify({'message': 'Announcement published successfully!', 'announcement_id': ann_id}), 201
    except Exception as e:
        return jsonify({'message': f'Failed to publish announcement: {str(e)}'}), 500

@app.route('/api/announcements/<int:ann_id>', methods=['DELETE'])
@token_required
@require_role(['admin', 'faculty'])
def delete_announcement(ann_id):
    existing = query_db("SELECT id FROM announcements WHERE id = ?;", (ann_id,), one=True)
    if not existing:
        return jsonify({'message': 'Announcement not found!'}), 404
        
    execute_db("DELETE FROM announcements WHERE id = ?;", (ann_id,))
    return jsonify({'message': 'Announcement deleted successfully!'})

# ----------------- NOTIFICATIONS API -----------------

@app.route('/api/notifications', methods=['GET'])
@token_required
def get_notifications():
    user_id = request.user['sub']
    notifications = query_db("SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 50;", (user_id,))
    return jsonify(notifications)

@app.route('/api/notifications/<int:notif_id>/read', methods=['PUT'])
@token_required
def mark_notification_read(notif_id):
    user_id = request.user['sub']
    existing = query_db("SELECT id FROM notifications WHERE id = ? AND user_id = ?;", (notif_id, user_id), one=True)
    if not existing:
        return jsonify({'message': 'Notification not found!'}), 404
        
    execute_db("UPDATE notifications SET is_read = 1 WHERE id = ?;", (notif_id,))
    return jsonify({'message': 'Notification marked as read.'})

# ----------------- ADMIN DIRECT PANEL OPERATIONS -----------------

@app.route('/api/admin/students', methods=['GET'])
@token_required
@require_role('admin')
def admin_get_students():
    students = query_db("""
        SELECT s.*, u.email, u.created_at 
        FROM students s 
        JOIN users u ON s.user_id = u.id 
        ORDER BY s.name ASC;
    """)
    return jsonify(students)

@app.route('/api/admin/students/<int:student_id>', methods=['DELETE'])
@token_required
@require_role('admin')
def admin_delete_student(student_id):
    student = query_db("SELECT user_id, name FROM students WHERE id = ?;", (student_id,), one=True)
    if not student:
        return jsonify({'message': 'Student not found!'}), 404
        
    # Delete the user (this cascades to students record)
    execute_db("DELETE FROM users WHERE id = ?;", (student['user_id'],))
    return jsonify({'message': f"Student '{student['name']}' deleted successfully!"})

@app.route('/api/admin/registrations', methods=['GET'])
@token_required
@require_role('admin')
def admin_get_registrations():
    registrations = query_db("""
        SELECT er.id as registration_id, er.status, er.registered_at,
               s.name as student_name, s.roll_no, s.department,
               e.title as event_title, e.date as event_date, e.venue as event_venue
        FROM event_registrations er
        JOIN students s ON er.student_id = s.id
        JOIN events e ON er.event_id = e.id
        ORDER BY er.registered_at DESC;
    """)
    return jsonify(registrations)

# ----------------- GEMINI AI INTEGRATION API -----------------

def get_db_rag_context():
    """Compiles relevant campus details from the local DB for Gemini system prompt."""
    events = query_db("SELECT title, description, category, date, time, venue FROM events;")
    clubs = query_db("SELECT name, description, category FROM clubs;")
    faculty = query_db("SELECT name, department, designation, office_location, email FROM faculty;")
    
    events_str = "\n".join([f"- {e['title']} ({e['category']}): {e['description']} | Date: {e['date']} {e['time']} | Venue: {e['venue']}" for e in events])
    clubs_str = "\n".join([f"- {c['name']} ({c['category']}): {c['description']}" for c in clubs])
    fac_str = "\n".join([f"- {f['name']} ({f['designation']} - {f['department']}): Office: {f['office_location']} | Email: {f['email']}" for f in faculty])
    
    context = f"""
=== CAMPUS DIRECTORY & INFO ===
[Faculty Directory]
{fac_str}

[Active Clubs]
{clubs_str}

[Upcoming Events]
{events_str}

[Campus FAQs]
- Registration: Students can register for events on the "Events" page by clicking the "Register" button. They can discover clubs in the "Club Discovery" tab and click "Join Club".
- Timetables: Available in the student timetable panel. First-semester Computer Science classes are held Monday through Friday, starting at 9:00 AM in Room 101/103/CS Lab 1.
- Welcome Theme: "Everything Freshers Need. One Smart Campus."
"""
    return context

def mock_gemini_response(prompt):
    """Fallback smart responder covering FAQ list when Gemini API key is missing."""
    p_lower = prompt.lower()
    
    if "event" in p_lower or "happening" in p_lower or "party" in p_lower:
        events = query_db("SELECT title, date, venue, description FROM events;")
        evt_list = "\n".join([f"• **{e['title']}** - Date: {e['date']} | Venue: {e['venue']}\n  _{e['description']}_" for e in events])
        return f"Here are the upcoming events on campus:\n\n{evt_list}\n\nYou can register for any of these directly in the **Events** page!"
        
    elif "club" in p_lower or "coding" in p_lower or "robot" in p_lower:
        clubs = query_db("SELECT name, category, description FROM clubs;")
        club_list = "\n".join([f"• **{c['name']}** ({c['category']}): {c['description']}" for c in clubs])
        return f"We have several amazing student clubs you can join:\n\n{club_list}\n\nTo join, go to the **Club Discovery** page on your dashboard and click 'Join'!"
        
    elif "register" in p_lower or "sign up" in p_lower:
        return ("To register for an event:\n"
                "1. Log in to your Student Account.\n"
                "2. Go to the **Events** tab on your sidebar.\n"
                "3. Select the event you want to join and click **Register**.\n"
                "4. Your registration status will update immediately under **My Registrations**.")
                
    elif "timetable" in p_lower or "schedule" in p_lower or "class" in p_lower:
        return ("Your class timetable is available in the **Timetable** section of your Student Dashboard.\n\n"
                "For CS 1st Semester, here is a quick overview of your weekly morning slots:\n"
                "• **Monday**: 9:00 AM - Applied Mathematics (Room 101), 10:15 AM - Intro to Programming (CS Lab 1)\n"
                "• **Tuesday**: 9:00 AM - Digital Electronics (Room 103), 10:15 AM - Intro to Programming (CS Lab 1)\n"
                "• **Wednesday**: 9:00 AM - Applied Mathematics, 10:15 AM - Professional English (Room 102)\n"
                "• **Thursday**: 9:00 AM - Digital Electronics, 14:00 PM - Programming Lab (CS Lab 1)\n"
                "• **Friday**: 9:00 AM - Environmental Science, 10:15 AM - Applied Mathematics\n\n"
                "Check the Timetable dashboard page for room numbers and faculty details!")
                
    elif "coordinator" in p_lower or "faculty" in p_lower or "who is" in p_lower or "office" in p_lower:
        facs = query_db("SELECT name, designation, department, office_location, email FROM faculty;")
        fac_list = "\n".join([f"• **{f['name']}** ({f['designation']}, {f['department']}) - Office: {f['office_location']} | Email: {f['email']}" for f in facs])
        return f"Here is the directory of faculty coordinators:\n\n{fac_list}"
        
    else:
        return ("Hello! I'm Gemini, your Smart Campus Assistant. I can help you with:\n"
                "• Answering questions about college events & workshops\n"
                "• Guiding you through registration processes\n"
                "• Recommending clubs (e.g. ByteCraft, Electra) based on interests\n"
                "• Reviewing class timetables and classroom locations\n"
                "• Contacting faculty coordinators\n\n"
                "What would you like to know today?")

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.get_json()
    prompt = data.get('message')
    
    if not prompt:
        return jsonify({'message': 'Message parameter is required!'}), 400
        
    api_key = os.environ.get("GEMINI_API_KEY")
    context_data = get_db_rag_context()
    
    if not api_key:
        # Fallback to local rule-based response if Gemini key is not configured
        ai_response = mock_gemini_response(prompt)
        return jsonify({'response': ai_response, 'source': 'local_mock'})
        
    # Construct complete prompt for Google Gemini model
    full_prompt = f"""You are "Gemini Assistant", the official AI guide of our campus portal.
Here is the official campus data retrieved from our SQLite database:
{context_data}

Rules:
1. Answer the student's question accurately using the provided campus directory, events, and club data.
2. If the user asks about something not included in the dataset, reply helpfully using general knowledge, but clearly state that it is not in our official college database records.
3. Be warm, enthusiastic, and welcoming, as your target audience consists of college freshers.
4. Format your responses clearly using Markdown (bold, bullet points, headers) for readability.

Student's question: {prompt}"""

    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
    headers = {"Content-Type": "application/json"}
    body = {
        "contents": [{
            "parts": [{
                "text": full_prompt
            }]
        }]
    }
    
    try:
        req = urllib.request.Request(url, data=json.dumps(body).encode('utf-8'), headers=headers, method='POST')
        with urllib.request.urlopen(req, timeout=10) as response:
            res_data = json.loads(response.read().decode('utf-8'))
            ai_text = res_data['candidates'][0]['content']['parts'][0]['text']
            return jsonify({'response': ai_text, 'source': 'gemini_api'})
    except Exception as e:
        print("Gemini API call failed:", e)
        # Fallback to mock response in case of API failure or timeout
        ai_response = mock_gemini_response(prompt)
        return jsonify({
            'response': f"*(API Offline - Fallback Active)*\n\n{ai_response}",
            'source': 'local_fallback_error'
        })

# ----------------- RUN THE APPLICATION -----------------

if __name__ == '__main__':
    # Running on 0.0.0.0 to enable accessibility from external dev devices
    app.run(host='0.0.0.0', port=5000, debug=True)
