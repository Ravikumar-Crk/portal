-- Smart Freshers Portal - MySQL Seed Data

USE smart_freshers_portal;

-- Disable checks to avoid seeding errors
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE notifications;
TRUNCATE TABLE announcements;
TRUNCATE TABLE timetables;
TRUNCATE TABLE club_members;
TRUNCATE TABLE clubs;
TRUNCATE TABLE event_registrations;
TRUNCATE TABLE events;
TRUNCATE TABLE faculty;
TRUNCATE TABLE students;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Insert Users (Password hashes match PBKDF2 structure or standard placeholders for MySQL)
-- Note: Salted PBKDF2 hashes used by backend are dynamic, here we insert sample records.
INSERT INTO users (id, email, password_hash, role) VALUES 
(1, 'admin@college.edu', '5857218318e80d28:e28a509930f78bc42f561f744e8bc4fa678c187bb0170a48b3b44b8ee9ff82be', 'admin'),
(2, 'student@college.edu', 'bf005273e970a256:d11b2dfb23ea0bf11e4bf3c990b7952fe4c36195bb70ac0092c431ba28bb98ba', 'student'),
(3, 'alice@college.edu', '0102030405060708:090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f202122232425262728', 'student'),
(4, 'sjenkins@college.edu', 'cf2e3612fa52cc19:4e8bdcfd2aefd1234a413d80bf49cb16b71f28b49e15df393b482bcbc18abef1', 'faculty'),
(5, 'rchen@college.edu', 'cf2e3612fa52cc19:4e8bdcfd2aefd1234a413d80bf49cb16b71f28b49e15df393b482bcbc18abef1', 'faculty'),
(6, 'ewatson@college.edu', 'cf2e3612fa52cc19:4e8bdcfd2aefd1234a413d80bf49cb16b71f28b49e15df393b482bcbc18abef1', 'faculty');

-- 2. Insert Faculty
INSERT INTO faculty (id, user_id, name, department, designation, office_location, phone, email) VALUES 
(1, 4, 'Dr. Sarah Jenkins', 'Computer Science', 'Professor & Head', 'Block A - Room 302', '9876543210', 'sjenkins@college.edu'),
(2, 5, 'Dr. Robert Chen', 'Electronics & Comm', 'Associate Professor', 'Block B - Room 104', '9876543211', 'rchen@college.edu'),
(3, 6, 'Prof. Emily Watson', 'Mechanical Eng', 'Assistant Professor', 'Block C - Room 205', '9876543212', 'ewatson@college.edu');

-- 3. Insert Students
INSERT INTO students (id, user_id, name, roll_no, department, semester, bio, interests) VALUES 
(1, 2, 'John Doe', 'CS1012026', 'Computer Science', '1st Semester', 'Passionate about coding, AI, and competitive programming.', 'coding,AI,hackathons,chess'),
(2, 3, 'Alice Smith', 'CS1022026', 'Computer Science', '1st Semester', 'Design enthusiast, reader, and creative writer.', 'ui/ux,reading,art,design');

-- 4. Insert Clubs
INSERT INTO clubs (id, name, description, category, coordinator_id) VALUES 
(1, 'ByteCraft', 'The coding and software development club of the campus. We organize hackathons, dev workshops, and open source projects.', 'Technical', 1),
(2, 'Electra', 'Robotics, IoT, and embedded systems club. Design smart hardware projects, participate in drone racing and robot combats.', 'Technical', 2),
(3, 'Zenith', 'The ultimate arts, literature, and dramatics society. Promoting self-expression, theatre, poetry, and graphic designs.', 'Cultural', 3);

-- 5. Insert Club Members
INSERT INTO club_members (club_id, student_id, role) VALUES 
(1, 1, 'lead'),
(1, 2, 'member'),
(3, 2, 'lead');

-- 6. Insert Events
INSERT INTO events (id, title, description, category, date, time, venue, coordinator_id, image_url) VALUES 
(1, 'Freshers Welcome Party 2026', 'Welcome to the new academic year! Join us for a grand night of live DJ music, talent showcase, food trucks, and networking with seniors.', 'Cultural', '2026-07-25', '17:00:00', 'Campus Main Auditorium', 3, '/assets/poster.jpg'),
(2, 'ByteCraft Code-A-Thon 2026', 'A 24-hour sprint challenge for freshmen to build creative projects. Team up, solve real-world problems, and win awesome tech prizes.', 'Technical', '2026-08-05', '09:00:00', 'Computer Science Lab 4', 1, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800'),
(3, 'Introduction to Arduino & IoT', 'A hands-on coding workshop on microcontrollers, sensors, and basic circuits. No prior hardware experience required.', 'Technical', '2026-08-12', '14:00:00', 'Robotics Laboratory (Block B)', 2, 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800');

-- 7. Insert Event Registrations
INSERT INTO event_registrations (event_id, student_id, status) VALUES 
(1, 1, 'registered'),
(1, 2, 'registered'),
(2, 1, 'registered');

-- 8. Insert Timetables
INSERT INTO timetables (department, semester, day_of_week, subject, time_slot, room, faculty_id) VALUES 
('Computer Science', '1st Semester', 'Monday', 'Applied Mathematics', '09:00 - 10:00', 'Room 101', 2),
('Computer Science', '1st Semester', 'Monday', 'Intro to Programming', '10:15 - 11:15', 'CS Lab 1', 1),
('Computer Science', '1st Semester', 'Monday', 'Professional English', '11:30 - 12:30', 'Room 102', 3),
('Computer Science', '1st Semester', 'Tuesday', 'Digital Electronics', '09:00 - 10:00', 'Room 103', 2),
('Computer Science', '1st Semester', 'Tuesday', 'Intro to Programming', '10:15 - 11:15', 'CS Lab 1', 1),
('Computer Science', '1st Semester', 'Tuesday', 'Physics Laboratory', '14:00 - 16:00', 'Block D Lab', 2),
('Computer Science', '1st Semester', 'Wednesday', 'Applied Mathematics', '09:00 - 10:00', 'Room 101', 2),
('Computer Science', '1st Semester', 'Wednesday', 'Professional English', '10:15 - 11:15', 'Room 102', 3),
('Computer Science', '1st Semester', 'Wednesday', 'Environmental Science', '11:30 - 12:30', 'Room 101', 1),
('Computer Science', '1st Semester', 'Thursday', 'Digital Electronics', '09:00 - 10:00', 'Room 103', 2),
('Computer Science', '1st Semester', 'Thursday', 'Intro to Programming', '10:15 - 11:15', 'CS Lab 1', 1),
('Computer Science', '1st Semester', 'Thursday', 'Programming Lab', '14:00 - 16:00', 'CS Lab 1', 1),
('Computer Science', '1st Semester', 'Friday', 'Environmental Science', '09:00 - 10:00', 'Room 101', 1),
('Computer Science', '1st Semester', 'Friday', 'Applied Mathematics', '10:15 - 11:15', 'Room 101', 2),
('Computer Science', '1st Semester', 'Friday', 'Professional English', '11:30 - 12:30', 'Room 102', 3);

-- 9. Insert Announcements
INSERT INTO announcements (title, content, category, created_by) VALUES 
('Welcome to College, Freshers!', 'We are thrilled to welcome the Class of 2026! Get ready for an exciting academic and co-curricular journey. Don\'t forget to complete your enrollment registration.', 'general', 1),
('Freshers Welcome Party Poster Released!', 'The theme and design for the Freshers Welcome Party 2026 are out. Check the events section to view the visual poster, details, and sign up!', 'event', 1),
('ByteCraft Coding Club Open for Registrations', 'Want to learn coding, build web apps, and participate in hackathons? Register for ByteCraft by exploring the Clubs Discovery tab.', 'club', 4);

-- 10. Insert Notifications
INSERT INTO notifications (user_id, title, content, is_read) VALUES 
(2, 'Welcome to Smart Freshers Portal', 'Start exploring your class timetables, register for events, and chat with our Gemini AI helper!', 0),
(2, 'Event Registration Confirmed', 'You are registered for the \'Freshers Welcome Party 2026\' on July 25. See you there!', 1),
(3, 'Welcome to Smart Freshers Portal', 'Your profile has been created successfully. Explore events and clubs now!', 0);
