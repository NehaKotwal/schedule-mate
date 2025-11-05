from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from datetime import datetime, timedelta
import os
import getpass

app = Flask(__name__)

# Config
app.config['SECRET_KEY'] = 'dev-secret-key'
# Auto-detect username for PostgreSQL (macOS uses current user, Linux might use 'postgres')
db_user = os.getenv('DB_USER', getpass.getuser())
app.config['SQLALCHEMY_DATABASE_URI'] = f'postgresql+psycopg://{db_user}:@localhost/uw_course_planner'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = 'jwt-secret-key'
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=1)

db = SQLAlchemy(app)
bcrypt = Bcrypt(app)
jwt = JWTManager(app)
CORS(app, supports_credentials=True, origins=['http://localhost:3000'])

# JWT error handlers
@jwt.expired_token_loader
def expired_token_callback(jwt_header, jwt_payload):
    return jsonify({'error': 'Token has expired'}), 401

@jwt.invalid_token_loader
def invalid_token_callback(error):
    return jsonify({'error': 'Invalid token', 'message': str(error)}), 422

@jwt.unauthorized_loader
def missing_token_callback(error):
    return jsonify({'error': 'Authorization token is missing', 'message': str(error)}), 401

# Models
class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(200), nullable=False)
    first_name = db.Column(db.String(50))
    last_name = db.Column(db.String(50))
    major = db.Column(db.String(100))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Course(db.Model):
    __tablename__ = 'courses'
    id = db.Column(db.Integer, primary_key=True)
    code = db.Column(db.String(20), nullable=False)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    credits = db.Column(db.Integer)
    department_id = db.Column(db.Integer, db.ForeignKey('departments.id'))

class Department(db.Model):
    __tablename__ = 'departments'
    id = db.Column(db.Integer, primary_key=True)
    code = db.Column(db.String(10), unique=True, nullable=False)
    name = db.Column(db.String(100), nullable=False)

class CourseOffering(db.Model):
    __tablename__ = 'course_offerings'
    id = db.Column(db.Integer, primary_key=True)
    course_id = db.Column(db.Integer, db.ForeignKey('courses.id'), nullable=False)
    section = db.Column(db.String(10))
    instructor = db.Column(db.String(100))
    day_of_week = db.Column(db.String(20))
    start_time = db.Column(db.Time)
    end_time = db.Column(db.Time)
    location = db.Column(db.String(50))
    quarter = db.Column(db.String(20))
    year = db.Column(db.Integer)
    capacity = db.Column(db.Integer)
    enrolled = db.Column(db.Integer, default=0)
    course = db.relationship('Course', backref='offerings')

class Schedule(db.Model):
    __tablename__ = 'schedules'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    name = db.Column(db.String(100), nullable=False)
    quarter = db.Column(db.String(20))
    year = db.Column(db.Integer)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class ScheduleCourse(db.Model):
    __tablename__ = 'schedule_courses'
    id = db.Column(db.Integer, primary_key=True)
    schedule_id = db.Column(db.Integer, db.ForeignKey('schedules.id'), nullable=False)
    offering_id = db.Column(db.Integer, db.ForeignKey('course_offerings.id'), nullable=False)
    offering = db.relationship('CourseOffering')
    schedule = db.relationship('Schedule', backref='courses')

# Routes
@app.route('/')
def index():
    return jsonify({'status': 'ok', 'message': 'UW Course Planner API'})

@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json()

    if User.query.filter_by(email=data['email']).first():
        return jsonify({'error': 'Email already exists'}), 400

    hashed_pw = bcrypt.generate_password_hash(data['password']).decode('utf-8')
    user = User(
        email=data['email'],
        password_hash=hashed_pw,
        first_name=data.get('first_name'),
        last_name=data.get('last_name'),
        major=data.get('major')
    )

    db.session.add(user)
    db.session.commit()

    token = create_access_token(identity=str(user.id))
    return jsonify({
        'token': token,
        'user': {
            'id': user.id,
            'email': user.email,
            'first_name': user.first_name,
            'last_name': user.last_name
        }
    })

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    user = User.query.filter_by(email=data['email']).first()

    if not user or not bcrypt.check_password_hash(user.password_hash, data['password']):
        return jsonify({'error': 'Invalid credentials'}), 401

    token = create_access_token(identity=str(user.id))
    return jsonify({
        'token': token,
        'user': {
            'id': user.id,
            'email': user.email,
            'first_name': user.first_name,
            'last_name': user.last_name,
            'major': user.major
        }
    })

@app.route('/api/courses', methods=['GET'])
def get_courses():
    courses = Course.query.all()
    return jsonify([{
        'id': c.id,
        'code': c.code,
        'title': c.title,
        'description': c.description,
        'credits': c.credits
    } for c in courses])

@app.route('/api/courses/<int:course_id>/offerings', methods=['GET'])
def get_course_offerings(course_id):
    offerings = CourseOffering.query.filter_by(course_id=course_id).all()
    return jsonify([{
        'id': o.id,
        'section': o.section,
        'instructor': o.instructor,
        'days': o.day_of_week,
        'start_time': o.start_time.strftime('%H:%M') if o.start_time else None,
        'end_time': o.end_time.strftime('%H:%M') if o.end_time else None,
        'location': o.location,
        'quarter': o.quarter,
        'year': o.year,
        'available': o.capacity - o.enrolled
    } for o in offerings])

@app.route('/api/schedules', methods=['GET'])
@jwt_required()
def get_schedules():
    user_id = int(get_jwt_identity())
    schedules = Schedule.query.filter_by(user_id=user_id).all()

    result = []
    for s in schedules:
        courses = []
        for sc in s.courses:
            offering = sc.offering
            courses.append({
                'offering_id': offering.id,
                'code': offering.course.code,
                'title': offering.course.title,
                'section': offering.section,
                'instructor': offering.instructor,
                'days': offering.day_of_week,
                'start_time': offering.start_time.strftime('%H:%M') if offering.start_time else None,
                'end_time': offering.end_time.strftime('%H:%M') if offering.end_time else None
            })

        result.append({
            'id': s.id,
            'name': s.name,
            'quarter': s.quarter,
            'year': s.year,
            'courses': courses
        })

    return jsonify(result)

@app.route('/api/schedules', methods=['POST'])
@jwt_required()
def create_schedule():
    try:
        user_id = int(get_jwt_identity())
        data = request.get_json()

        print(f"Creating schedule for user {user_id}: {data}")

        schedule = Schedule(
            user_id=user_id,
            name=data['name'],
            quarter=data.get('quarter', 'Winter'),
            year=data.get('year', 2025)
        )
        db.session.add(schedule)
        db.session.commit()

        print(f"Schedule created: {schedule.id}")

        return jsonify({
            'id': schedule.id,
            'name': schedule.name,
            'quarter': schedule.quarter,
            'year': schedule.year,
            'courses': []
        })
    except Exception as e:
        print(f"Error creating schedule: {str(e)}")
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

def check_time_conflict(offering1, offering2):
    """Check if two course offerings have conflicting times"""
    # Check if they share any days
    days1 = set(offering1.day_of_week.replace('Th', 'H').replace('T', 'T').replace('M', 'M').replace('W', 'W').replace('F', 'F'))
    days2 = set(offering2.day_of_week.replace('Th', 'H').replace('T', 'T').replace('M', 'M').replace('W', 'W').replace('F', 'F'))

    # Parse days properly (handle "Th" as single day)
    def parse_days(day_str):
        days = []
        i = 0
        while i < len(day_str):
            if i < len(day_str) - 1 and day_str[i:i+2] == 'Th':
                days.append('Th')
                i += 2
            else:
                days.append(day_str[i])
                i += 1
        return set(days)

    days1 = parse_days(offering1.day_of_week)
    days2 = parse_days(offering2.day_of_week)

    # If no common days, no conflict
    if not days1.intersection(days2):
        return False

    # Check time overlap
    start1 = offering1.start_time
    end1 = offering1.end_time
    start2 = offering2.start_time
    end2 = offering2.end_time

    # Times overlap if: start1 < end2 AND start2 < end1
    return start1 < end2 and start2 < end1

@app.route('/api/schedules/<int:schedule_id>/courses', methods=['POST'])
@jwt_required()
def add_course_to_schedule(schedule_id):
    user_id = int(get_jwt_identity())
    schedule = Schedule.query.filter_by(id=schedule_id, user_id=user_id).first()

    if not schedule:
        return jsonify({'error': 'Schedule not found'}), 404

    data = request.get_json()
    offering_id = data['offering_id']

    # Get the new offering
    new_offering = CourseOffering.query.get(offering_id)
    if not new_offering:
        return jsonify({'error': 'Course offering not found'}), 404

    # Check if already added
    existing = ScheduleCourse.query.filter_by(
        schedule_id=schedule_id,
        offering_id=offering_id
    ).first()

    if existing:
        return jsonify({'error': 'Course already in schedule'}), 400

    # Check for time conflicts with existing courses
    for sc in schedule.courses:
        existing_offering = sc.offering
        if check_time_conflict(new_offering, existing_offering):
            return jsonify({
                'error': f'Time conflict with {existing_offering.course.code} Section {existing_offering.section}',
                'conflicting_course': {
                    'code': existing_offering.course.code,
                    'section': existing_offering.section,
                    'days': existing_offering.day_of_week,
                    'time': f"{existing_offering.start_time.strftime('%H:%M')}-{existing_offering.end_time.strftime('%H:%M')}"
                }
            }), 409

    schedule_course = ScheduleCourse(
        schedule_id=schedule_id,
        offering_id=offering_id
    )
    db.session.add(schedule_course)
    db.session.commit()

    return jsonify({'success': True})

@app.route('/api/schedules/<int:schedule_id>/courses/<int:offering_id>', methods=['DELETE'])
@jwt_required()
def remove_course_from_schedule(schedule_id, offering_id):
    user_id = int(get_jwt_identity())
    schedule = Schedule.query.filter_by(id=schedule_id, user_id=user_id).first()

    if not schedule:
        return jsonify({'error': 'Schedule not found'}), 404

    schedule_course = ScheduleCourse.query.filter_by(
        schedule_id=schedule_id,
        offering_id=offering_id
    ).first()

    if schedule_course:
        db.session.delete(schedule_course)
        db.session.commit()

    return jsonify({'success': True})

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True, host='0.0.0.0', port=5000)
