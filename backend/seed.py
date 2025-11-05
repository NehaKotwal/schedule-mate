from app import app, db, User, Department, Course, CourseOffering, bcrypt
from datetime import time

with app.app_context():
    # Drop and recreate
    db.drop_all()
    db.create_all()

    # Create departments
    cse = Department(code='CSE', name='Computer Science & Engineering')
    math = Department(code='MATH', name='Mathematics')
    phys = Department(code='PHYS', name='Physics')
    db.session.add_all([cse, math, phys])
    db.session.commit()

    # Create courses
    courses_data = [
        ('CSE 142', 'Computer Programming I', 'Intro to Java', 4, cse.id),
        ('CSE 143', 'Computer Programming II', 'Data structures in Java', 4, cse.id),
        ('CSE 311', 'Foundations of Computing I', 'Mathematical logic and proofs', 4, cse.id),
        ('CSE 332', 'Data Abstractions', 'Advanced data structures', 4, cse.id),
        ('CSE 333', 'Systems Programming', 'C/C++ and memory management', 4, cse.id),
        ('MATH 126', 'Calculus III', 'Multivariable calculus', 5, math.id),
        ('MATH 308', 'Linear Algebra', 'Matrices and vector spaces', 3, math.id),
        ('PHYS 121', 'Mechanics', 'Classical mechanics and Newton\'s laws', 5, phys.id),
    ]

    courses = []
    for code, title, desc, credits, dept_id in courses_data:
        c = Course(code=code, title=title, description=desc, credits=credits, department_id=dept_id)
        courses.append(c)
        db.session.add(c)
    db.session.commit()

    # Create offerings (including some with conflicting times)
    offerings_data = [
        # CSE 142 - Multiple sections with conflicts
        (courses[0].id, 'A', 'Prof. Johnson', 'MWF', '09:30', '10:20', 'CSE 142', 30),
        (courses[0].id, 'B', 'Prof. Smith', 'MWF', '11:30', '12:20', 'CSE 142', 30),
        (courses[0].id, 'C', 'Prof. Anderson', 'MWF', '09:30', '10:20', 'MGH 228', 28),  # CONFLICTS with 142A

        # CSE 143 - Multiple sections
        (courses[1].id, 'A', 'Prof. Lee', 'MWF', '13:30', '14:20', 'CSE 143', 25),
        (courses[1].id, 'B', 'Prof. Davis', 'TTh', '10:30', '11:50', 'CSE 143', 25),
        (courses[1].id, 'C', 'Prof. White', 'MWF', '09:00', '09:50', 'MGH 254', 30),

        # CSE 311 - Conflicts with CSE 142B
        (courses[2].id, 'A', 'Prof. Wilson', 'MWF', '10:30', '11:20', 'CSE 311', 20),
        (courses[2].id, 'B', 'Prof. Chen', 'MWF', '11:30', '12:20', 'MGH 389', 22),  # CONFLICTS with 142B

        # CSE 332 - Conflicts with CSE 143B
        (courses[3].id, 'A', 'Prof. Brown', 'TTh', '13:00', '14:20', 'CSE 332', 20),
        (courses[3].id, 'B', 'Prof. Miller', 'TTh', '10:30', '11:50', 'KNE 120', 18),  # CONFLICTS with 143B

        # CSE 333 - Multiple sections
        (courses[4].id, 'A', 'Prof. Garcia', 'MWF', '14:30', '15:20', 'CSE 333', 22),
        (courses[4].id, 'B', 'Prof. Thomas', 'TTh', '13:30', '14:50', 'CSE 405', 20),  # Partial conflict with 332A

        # MATH 126 - Partial overlap with CSE 142A
        (courses[5].id, 'A', 'Prof. Martinez', 'MWF', '08:30', '09:20', 'THO 234', 35),
        (courses[5].id, 'B', 'Prof. Rodriguez', 'MWF', '09:00', '09:50', 'KNE 210', 30),  # Partial conflict with 142A

        # MATH 308 - Multiple sections
        (courses[6].id, 'A', 'Prof. Taylor', 'TTh', '15:00', '16:20', 'SAV 132', 30),
        (courses[6].id, 'B', 'Prof. Clark', 'MWF', '14:00', '14:50', 'THO 125', 28),

        # PHYS 121 - Conflicts with CSE 333A
        (courses[7].id, 'A', 'Prof. Lewis', 'MWF', '14:30', '15:20', 'PHY 105', 40),  # CONFLICTS with 333A
        (courses[7].id, 'B', 'Prof. Walker', 'TTh', '09:00', '10:20', 'PHY 119', 35),
    ]

    for course_id, section, instructor, days, start, end, location, capacity in offerings_data:
        start_time = time(*map(int, start.split(':')))
        end_time = time(*map(int, end.split(':')))
        o = CourseOffering(
            course_id=course_id,
            section=section,
            instructor=instructor,
            day_of_week=days,
            start_time=start_time,
            end_time=end_time,
            location=location,
            quarter='Winter',
            year=2025,
            capacity=capacity,
            enrolled=0
        )
        db.session.add(o)
    db.session.commit()

    # Create test users
    users_data = [
        ('student@uw.edu', 'password', 'Alex', 'Johnson', 'Computer Science'),
        ('test@uw.edu', 'password', 'Sam', 'Smith', 'Mathematics'),
    ]

    for email, password, fname, lname, major in users_data:
        hashed = bcrypt.generate_password_hash(password).decode('utf-8')
        u = User(email=email, password_hash=hashed, first_name=fname, last_name=lname, major=major)
        db.session.add(u)
    db.session.commit()

    print('✓ Database seeded!')
    print(f'✓ Created {len(courses)} courses with {len(offerings_data)} sections')
    print('✓ Login: student@uw.edu / password')
    print('')
    print('Conflicting courses for testing:')
    print('  - CSE 142 A & C: Same time MWF 9:30-10:20')
    print('  - CSE 142 B & CSE 311 B: Same time MWF 11:30-12:20')
    print('  - CSE 143 B & CSE 332 B: Same time TTh 10:30-11:50')
    print('  - CSE 333 A & PHYS 121 A: Same time MWF 14:30-15:20')
    print('  - MATH 126 B partially overlaps CSE 142 A')
