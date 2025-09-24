import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import pkg from 'pg';

dotenv.config(); // Load env variables from .env
const { Pool } = pkg;

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.json());

const pool = new Pool({
    user: process.env.PGUSER,
    host: process.env.PGHOST,
    database: process.env.PGDATABASE,
    password: process.env.PGPASSWORD,
    port: process.env.PGPORT
});

app.post('/auth/validate-uid', async (req, res) => {
    const { code } = req.body;
    if (!code) return res.status(400).json({ success: false, message: 'UID is required' });

    try {
        const query = 'SELECT * FROM uids WHERE uid = $1';
        const result = await pool.query(query, [code]);

        if (result.rowCount === 0) {
            return res.status(401).json({ success: false, message: 'Invalid UID' });
        }

        const uidRow = result.rows[0];

        if (uidRow.used) {
            return res.status(403).json({ success: false, message: 'UID already used' });
        }

        // Mark UID as used
        await pool.query('UPDATE uids SET used = TRUE WHERE uid = $1', [code]);

        res.json({ success: true, message: 'Authenticated' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
