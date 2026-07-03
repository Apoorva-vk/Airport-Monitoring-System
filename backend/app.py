from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3
import json
import random
from datetime import datetime, timedelta
import os
app = Flask(__name__)
CORS(app)

DB_PATH = 'airport.db'


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_db()
    c = conn.cursor()

    c.execute('''CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT DEFAULT 'staff',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )''')

    c.execute('''CREATE TABLE IF NOT EXISTS flights (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        flight_number TEXT UNIQUE NOT NULL,
        airline TEXT NOT NULL,
        origin TEXT NOT NULL,
        destination TEXT NOT NULL,
        departure_time TEXT NOT NULL,
        arrival_time TEXT NOT NULL,
        status TEXT DEFAULT 'On Time',
        gate TEXT,
        terminal TEXT,
        aircraft_type TEXT,
        passengers INTEGER DEFAULT 0,
        capacity INTEGER DEFAULT 180,
        prediction TEXT DEFAULT 'On Time',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )''')

    c.execute('''CREATE TABLE IF NOT EXISTS passengers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        passport TEXT UNIQUE NOT NULL,
        nationality TEXT,
        flight_id INTEGER,
        seat TEXT,
        status TEXT DEFAULT 'Checked In',
        risk_level TEXT DEFAULT 'Low',
        boarding_time TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (flight_id) REFERENCES flights(id)
    )''')

    c.execute('''CREATE TABLE IF NOT EXISTS baggage (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        tag_id TEXT UNIQUE NOT NULL,
        passenger_id INTEGER,
        flight_id INTEGER,
        weight REAL,
        status TEXT DEFAULT 'Checked In',
        location TEXT DEFAULT 'Check-in Counter',
        last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (passenger_id) REFERENCES passengers(id),
        FOREIGN KEY (flight_id) REFERENCES flights(id)
    )''')

    c.execute('''CREATE TABLE IF NOT EXISTS alerts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT NOT NULL,
        severity TEXT DEFAULT 'info',
        title TEXT NOT NULL,
        message TEXT NOT NULL,
        is_read INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )''')

    c.execute('''CREATE TABLE IF NOT EXISTS security_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        checkpoint TEXT NOT NULL,
        event_type TEXT NOT NULL,
        passenger_id INTEGER,
        details TEXT,
        severity TEXT DEFAULT 'low',
        resolved INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )''')

    # Seed data
    flights_data = [
        ('AI-101', 'Air India', 'Mumbai', 'Delhi', '06:00',
         '08:15', 'On Time', 'A1', 'T1', 'Boeing 737', 156, 180),
        ('6E-202', 'IndiGo', 'Bangalore', 'Chennai', '07:30',
         '08:45', 'Delayed', 'B3', 'T2', 'Airbus A320', 142, 180),
        ('SG-303', 'SpiceJet', 'Delhi', 'Kolkata', '09:00',
         '11:30', 'On Time', 'C2', 'T1', 'Boeing 737', 168, 180),
        ('UK-404', 'Vistara', 'Hyderabad', 'Mumbai', '10:15',
         '12:00', 'Boarding', 'D1', 'T3', 'Airbus A320', 175, 180),
        ('AI-505', 'Air India', 'Chennai', 'Bangalore', '11:00',
         '12:10', 'On Time', 'A4', 'T1', 'ATR 72', 68, 72),
        ('EK-606', 'Emirates', 'Dubai', 'Bangalore', '13:30',
         '19:00', 'On Time', 'E1', 'T2', 'Boeing 777', 295, 354),
        ('BA-707', 'British Airways', 'London', 'Mumbai', '14:00',
         '03:30+1', 'Delayed', 'F2', 'T3', 'Boeing 787', 210, 264),
        ('QR-808', 'Qatar Airways', 'Doha', 'Delhi', '15:45',
         '20:15', 'On Time', 'G1', 'T2', 'Airbus A380', 380, 517),
    ]

    for f in flights_data:
        c.execute('''INSERT OR IGNORE INTO flights 
            (flight_number, airline, origin, destination, departure_time, arrival_time, status, gate, terminal, aircraft_type, passengers, capacity)
            VALUES (?,?,?,?,?,?,?,?,?,?,?,?)''', f)

    passengers_data = [
        ('Rahul Sharma', 'IN123456', 'Indian', 1, '12A', 'Boarded', 'Low'),
        ('Priya Patel', 'IN234567', 'Indian', 1, '15C', 'Checked In', 'Low'),
        ('Amit Kumar', 'IN345678', 'Indian', 2, '8B', 'Security Check', 'Medium'),
        ('Sarah Johnson', 'US456789', 'American', 6, '32A', 'Boarded', 'Low'),
        ('Mohammed Ali', 'PK567890', 'Pakistani',
         6, '14D', 'Security Hold', 'High'),
        ('Zhang Wei', 'CN678901', 'Chinese', 8, '22B', 'Checked In', 'Low'),
        ('Emma Williams', 'GB789012', 'British', 7, '5A', 'Boarding', 'Low'),
    ]

    for p in passengers_data:
        c.execute('''INSERT OR IGNORE INTO passengers 
            (name, passport, nationality, flight_id, seat, status, risk_level)
            VALUES (?,?,?,?,?,?,?)''', p)

    baggage_data = [
        ('BAG-001', 1, 1, 23.5, 'Loaded', 'Aircraft Hold Bay 3'),
        ('BAG-002', 1, 1, 18.2, 'Loaded', 'Aircraft Hold Bay 3'),
        ('BAG-003', 2, 1, 21.0, 'In Transit', 'Baggage Belt 2'),
        ('BAG-004', 3, 2, 15.5, 'Security Check', 'Security Scanner 4'),
        ('BAG-005', 4, 6, 28.0, 'Checked In', 'Check-in Counter'),
        ('BAG-006', 5, 6, 9.5, 'Hold', 'Security Office'),
        ('BAG-007', 7, 7, 22.0, 'In Transit', 'Baggage Belt 1'),
    ]

    for b in baggage_data:
        c.execute('''INSERT OR IGNORE INTO baggage 
            (tag_id, passenger_id, flight_id, weight, status, location)
            VALUES (?,?,?,?,?,?)''', b)

    alerts_data = [
        ('security', 'high', 'Suspicious Passenger Flagged',
         'Passenger Mohammed Ali (PK567890) flagged for additional screening at Gate G1', 0),
        ('flight', 'warning', 'Flight Delay - 6E-202',
         'IndiGo flight 6E-202 to Chennai delayed by 45 minutes due to technical issues', 0),
        ('baggage', 'warning', 'Baggage Security Hold',
         'BAG-006 held at security for manual inspection', 0),
        ('flight', 'info', 'New Flight Added - QR-808',
         'Qatar Airways QR-808 from Doha has been added to the schedule', 1),
        ('system', 'critical', 'Gate Change Alert',
         'British Airways BA-707 gate changed from F2 to F5', 0),
    ]

    for a in alerts_data:
        c.execute(
            '''INSERT OR IGNORE INTO alerts (type, severity, title, message, is_read) VALUES (?,?,?,?,?)''', a)

    security_events_data = [
        ('Gate A1', 'Routine Screening', 1, 'Standard check completed', 'low', 1),
        ('Gate G1', 'Enhanced Screening', 5,
         'Passenger flagged by AI system', 'high', 0),
        ('Checkpoint 3', 'Baggage Alarm', None,
         'Metallic object detected in hand luggage', 'medium', 1),
        ('Terminal 2 Entrance', 'Unauthorized Access Attempt', None,
         'Unidentified individual attempted staff access', 'high', 0),
    ]

    for s in security_events_data:
        c.execute('''INSERT OR IGNORE INTO security_events 
            (checkpoint, event_type, passenger_id, details, severity, resolved) VALUES (?,?,?,?,?,?)''', s)

    conn.commit()
    conn.close()

# ---- AUTH ----


@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    conn = get_db()
    user = conn.execute('SELECT * FROM users WHERE email=? AND password=?',
                        (data.get('email'), data.get('password'))).fetchone()
    conn.close()
    if user:
        return jsonify({'success': True, 'user': dict(user)})
    # Demo login
    if data.get('email') == 'admin@airport.com' and data.get('password') == 'admin123':
        return jsonify({'success': True, 'user': {'id': 0, 'name': 'Admin User', 'email': 'admin@airport.com', 'role': 'admin'}})
    return jsonify({'success': False, 'message': 'Invalid credentials'}), 401


@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    conn = get_db()
    try:
        conn.execute('INSERT INTO users (name, email, password, role) VALUES (?,?,?,?)',
                     (data['name'], data['email'], data['password'], data.get('role', 'staff')))
        conn.commit()
        return jsonify({'success': True, 'message': 'Registration successful'})
    except sqlite3.IntegrityError:
        return jsonify({'success': False, 'message': 'Email already exists'}), 400
    finally:
        conn.close()

# ---- FLIGHTS ----


@app.route('/api/flights', methods=['GET'])
def get_flights():
    conn = get_db()
    flights = conn.execute(
        'SELECT * FROM flights ORDER BY departure_time').fetchall()
    conn.close()
    return jsonify([dict(f) for f in flights])


@app.route('/api/flights', methods=['POST'])
def add_flight():
    data = request.json
    conn = get_db()
    try:
        conn.execute('''INSERT INTO flights 
            (flight_number, airline, origin, destination, departure_time, arrival_time, 
             status, gate, terminal, aircraft_type, passengers, capacity)
            VALUES (?,?,?,?,?,?,?,?,?,?,?,?)''',
                     (data['flight_number'], data['airline'], data['origin'], data['destination'],
                      data['departure_time'], data['arrival_time'], data.get(
                         'status', 'On Time'),
                         data.get('gate', 'TBD'), data.get('terminal', 'T1'), data.get(
                         'aircraft_type', 'Boeing 737'),
                         data.get('passengers', 0), data.get('capacity', 180)))
        conn.commit()
        return jsonify({'success': True, 'message': 'Flight added successfully'})
    except sqlite3.IntegrityError:
        return jsonify({'success': False, 'message': 'Flight number already exists'}), 400
    finally:
        conn.close()


@app.route('/api/flights/<int:fid>', methods=['PUT'])
def update_flight(fid):
    data = request.json
    conn = get_db()
    conn.execute('UPDATE flights SET status=?, gate=? WHERE id=?',
                 (data.get('status'), data.get('gate'), fid))
    conn.commit()
    conn.close()
    return jsonify({'success': True})


@app.route('/api/flights/<int:fid>', methods=['DELETE'])
def delete_flight(fid):
    conn = get_db()
    conn.execute('DELETE FROM flights WHERE id=?', (fid,))
    conn.commit()
    conn.close()
    return jsonify({'success': True})

# ---- PASSENGERS ----


@app.route('/api/passengers', methods=['GET'])
def get_passengers():
    conn = get_db()
    passengers = conn.execute('''
        SELECT p.*, f.flight_number, f.destination FROM passengers p
        LEFT JOIN flights f ON p.flight_id = f.id
    ''').fetchall()
    conn.close()
    return jsonify([dict(p) for p in passengers])


@app.route('/api/passengers', methods=['POST'])
def add_passenger():
    data = request.json
    conn = get_db()
    try:
        conn.execute('''INSERT INTO passengers (name, passport, nationality, flight_id, seat, status, risk_level)
            VALUES (?,?,?,?,?,?,?)''',
                     (data['name'], data['passport'], data.get('nationality'), data.get('flight_id'),
                      data.get('seat'), data.get('status', 'Checked In'), data.get('risk_level', 'Low')))
        conn.commit()
        return jsonify({'success': True})
    except sqlite3.IntegrityError:
        return jsonify({'success': False, 'message': 'Passport already registered'}), 400
    finally:
        conn.close()

# ---- BAGGAGE ----


@app.route('/api/baggage', methods=['GET'])
def get_baggage():
    conn = get_db()
    baggage = conn.execute('''
        SELECT b.*, p.name as passenger_name, f.flight_number FROM baggage b
        LEFT JOIN passengers p ON b.passenger_id = p.id
        LEFT JOIN flights f ON b.flight_id = f.id
    ''').fetchall()
    conn.close()
    return jsonify([dict(b) for b in baggage])


@app.route('/api/baggage/<int:bid>/advance', methods=['POST'])
def advance_baggage(bid):
    stages = ['Checked In', 'Check-in Counter', 'Security Scanner', 'Baggage Sorting',
              'In Transit', 'Aircraft Hold', 'Loaded', 'Delivered']
    conn = get_db()
    bag = conn.execute('SELECT * FROM baggage WHERE id=?', (bid,)).fetchone()
    if bag:
        current = bag['status']
        try:
            idx = stages.index(current)
            next_stage = stages[min(idx + 1, len(stages) - 1)]
        except:
            next_stage = stages[1]
        conn.execute('UPDATE baggage SET status=?, location=?, last_updated=CURRENT_TIMESTAMP WHERE id=?',
                     (next_stage, next_stage, bid))
        conn.commit()
    conn.close()
    return jsonify({'success': True})

# ---- ALERTS ----


@app.route('/api/alerts', methods=['GET'])
def get_alerts():
    conn = get_db()
    alerts = conn.execute(
        'SELECT * FROM alerts ORDER BY created_at DESC').fetchall()
    conn.close()
    return jsonify([dict(a) for a in alerts])


@app.route('/api/alerts/<int:aid>/read', methods=['POST'])
def mark_read(aid):
    conn = get_db()
    conn.execute('UPDATE alerts SET is_read=1 WHERE id=?', (aid,))
    conn.commit()
    conn.close()
    return jsonify({'success': True})


@app.route('/api/alerts/mark-all-read', methods=['POST'])
def mark_all_read():
    conn = get_db()
    conn.execute('UPDATE alerts SET is_read=1')
    conn.commit()
    conn.close()
    return jsonify({'success': True})

# ---- SECURITY ----


@app.route('/api/security', methods=['GET'])
def get_security():
    conn = get_db()
    events = conn.execute('''
        SELECT s.*, p.name as passenger_name FROM security_events s
        LEFT JOIN passengers p ON s.passenger_id = p.id
        ORDER BY s.created_at DESC
    ''').fetchall()
    conn.close()
    return jsonify([dict(e) for e in events])


@app.route('/api/security/<int:eid>/resolve', methods=['POST'])
def resolve_security(eid):
    conn = get_db()
    conn.execute('UPDATE security_events SET resolved=1 WHERE id=?', (eid,))
    conn.commit()
    conn.close()
    return jsonify({'success': True})

# ---- STATS ----


@app.route('/api/stats', methods=['GET'])
def get_stats():
    conn = get_db()
    total_flights = conn.execute(
        'SELECT COUNT(*) as c FROM flights').fetchone()['c']
    delayed = conn.execute(
        "SELECT COUNT(*) as c FROM flights WHERE status='Delayed'").fetchone()['c']
    total_passengers = conn.execute(
        'SELECT SUM(passengers) as c FROM flights').fetchone()['c'] or 0
    alerts_unread = conn.execute(
        'SELECT COUNT(*) as c FROM alerts WHERE is_read=0').fetchone()['c']
    security_open = conn.execute(
        'SELECT COUNT(*) as c FROM security_events WHERE resolved=0').fetchone()['c']
    conn.close()
    return jsonify({
        'total_flights': total_flights,
        'delayed_flights': delayed,
        'total_passengers': total_passengers,
        'unread_alerts': alerts_unread,
        'open_security_events': security_open,
        'on_time_rate': round((total_flights - delayed) / max(total_flights, 1) * 100, 1)
    })


if __name__ == '__main__':
    init_db()
    app.run(debug=True, port=5000)
