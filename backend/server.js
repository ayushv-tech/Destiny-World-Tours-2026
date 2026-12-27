const db = require('./db');
const express = require('express');
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cors({
    origin: 'http://127.0.0.1:5500'
}));
const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Welcome to Destiny World Tours Backend!');
});

app.get('/api/packages', (req, res) => {
    const sql = 'SELECT * FROM packages';

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Error fetching packages'
            });
        }

        res.json(results);
    });
});

app.post('/api/bookings', (req, res) => {
    const { package_id, customer_name, customer_email, travel_date, persons } = req.body;

    const sql = `
        INSERT INTO bookings
        (user_id, package_id, customer_name, customer_email, travel_date, persons)
        VALUES (NULL, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        package_id,
        customer_name,
        customer_email,
        travel_date,
        persons
    ], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ message: 'Booking failed' });
        }

        res.status(201).json({
            message: 'Booking successful!',
            bookingId: result.insertId
        });
    });
});

app.get('/api/bookings', (req, res) => {
    const sql = 'SELECT * FROM bookings ORDER BY id DESC';

    db.query(sql, (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                message: 'Error fetching bookings'
            });
        }

        res.json(results);
    });
});
app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body;

    const sql = `
        INSERT INTO contact_messages
        (name, email, subject, message)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [name, email, subject, message], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                message: 'Message sending failed'
            });
        }

        res.status(201).json({
            message: 'Message sent successfully!'
        });
    });
});

// SAVE HOTEL BOOKING
app.post('/api/hotel-bookings', (req, res) => {
    const {
        customer_name,
        customer_email,
        hotel_name,
        check_in,
        check_out,
        rooms,
        guests
    } = req.body;

    const sql = `
        INSERT INTO hotel_bookings
        (customer_name, customer_email, hotel_name,
        check_in, check_out, rooms, guests)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        customer_name,
        customer_email,
        hotel_name,
        check_in,
        check_out,
        rooms,
        guests
    ], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                message: 'Hotel booking failed'
            });
        }

        res.status(201).json({
            message: 'Hotel booking successful!',
            bookingId: result.insertId
        });
    });
});

// GET HOTEL BOOKINGS
app.get('/api/hotel-bookings', (req, res) => {
    const sql = 'SELECT * FROM hotel_bookings ORDER BY id DESC';

    db.query(sql, (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                message: 'Error fetching hotel bookings'
            });
        }

        res.json(results);
    });
});

app.get('/api/contact-messages', (req, res) => {
    const sql = 'SELECT * FROM contact_messages ORDER BY id DESC';

    db.query(sql, (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                message: 'Error fetching messages'
            });
        }

        res.json(results);
    });
});
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});