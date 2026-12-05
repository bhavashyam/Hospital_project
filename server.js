const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(__dirname));

// ROOT ROUTE
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

/* ---------------- DATABASE CONNECTION (AIVEN + LOCAL) ---------------- */

function buildDbConfig() {
    const isRemote =
        Boolean(process.env.DATABASE_URL) ||
        (Boolean(process.env.DB_HOST) && process.env.DB_HOST !== "localhost" && process.env.DB_HOST !== "127.0.0.1") ||
        process.env.DB_SSL === "true";

    const sslConfig =
        process.env.DB_SSL === "false"
            ? undefined
            : process.env.DB_CA_CERT
              ? { ca: process.env.DB_CA_CERT.replace(/\\n/g, "\n"), rejectUnauthorized: true }
              : isRemote
                ? { rejectUnauthorized: false }
                : undefined;

    if (process.env.DATABASE_URL) {
        const url = new URL(process.env.DATABASE_URL);
        return {
            host: url.hostname,
            port: Number(url.port) || 3306,
            user: decodeURIComponent(url.username),
            password: decodeURIComponent(url.password),
            database: url.pathname.replace(/^\//, "") || "defaultdb",
            ...(sslConfig ? { ssl: sslConfig } : {}),
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0,
            enableKeepAlive: true,
            keepAliveInitialDelay: 0
        };
    }

    return {
        host: process.env.DB_HOST || "localhost",
        user: process.env.DB_USER || "root",
        password: process.env.DB_PASSWORD || "root123",
        database: process.env.DB_NAME || "hospital",
        port: Number(process.env.DB_PORT) || 3306,
        ...(sslConfig ? { ssl: sslConfig } : {}),
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
        enableKeepAlive: true,
        keepAliveInitialDelay: 0
    };
}

const db = mysql.createPool(buildDbConfig());

db.getConnection((err, connection) => {
    if (err) {
        console.log("❌ DB Error:", err.message);
    } else {
        console.log("✅ MySQL Connected");
        connection.release();
        initDB();
    }
});

function initDB() {
    const createdoctor = `
    CREATE TABLE IF NOT EXISTS doctor (
        doctor_id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        specialization VARCHAR(100) NOT NULL,
        email VARCHAR(100),
        availability_from TIME,
        availability_to TIME,
        room_no VARCHAR(20)
    )`;

    const createpatient = `
    CREATE TABLE IF NOT EXISTS patient (
        patient_id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        gender VARCHAR(10),
        age INT,
        disease VARCHAR(100),
        join_date DATE,
        blood_group VARCHAR(5)
    )`;

    const createAppointment = `
    CREATE TABLE IF NOT EXISTS appointment_details (
        appointment_id INT AUTO_INCREMENT PRIMARY KEY,
        patient_id INT NOT NULL,
        doctor_id INT NOT NULL,
        appointment_date DATE,
        bill_amount DECIMAL(10,2),
        FOREIGN KEY (patient_id) REFERENCES patient(patient_id) ON DELETE CASCADE,
        FOREIGN KEY (doctor_id) REFERENCES doctor(doctor_id) ON DELETE CASCADE
    )`;

    const seeddoctors = `
    INSERT IGNORE INTO doctor (doctor_id, name, specialization, email, availability_from, availability_to, room_no) VALUES
    (1, 'Dr. Arjun Mehta', 'Cardiology', 'arjun@hospital.com', '09:00:00', '13:00:00', '101'),
    (2, 'Dr. Priya Sharma', 'Dermatology', 'priya@hospital.com', '10:00:00', '14:00:00', '102'),
    (3, 'Dr. Rahul Verma', 'Neurology', 'rahul@hospital.com', '11:00:00', '15:00:00', '103'),
    (4, 'Dr. Sneha Patel', 'Orthopedic', 'sneha@hospital.com', '09:30:00', '12:30:00', '104'),
    (5, 'Dr. Vikram Singh', 'General Physician', 'vikram@hospital.com', '12:00:00', '16:00:00', '105'),
    (6, 'Dr. Ananya Roy', 'Cardiology', 'ananya.roy@hospital.com', '08:00:00', '12:00:00', '106'),
    (7, 'Dr. Rajesh Kothari', 'Neurology', 'rajesh.k@hospital.com', '10:00:00', '14:00:00', '107'),
    (8, 'Dr. Meera Nambiar', 'Pediatrics', 'meera.n@hospital.com', '13:00:00', '17:00:00', '108'),
    (9, 'Dr. Vikramaditya Joshi', 'Orthopedic', 'vikram.j@hospital.com', '09:00:00', '13:00:00', '109'),
    (10, 'Dr. Sunita Deshmukh', 'Dermatology', 'sunita.d@hospital.com', '11:00:00', '15:00:00', '110'),
    (11, 'Dr. Farhan Qureshi', 'General Physician', 'farhan.q@hospital.com', '10:00:00', '14:00:00', '111'),
    (12, 'Dr. Kavita Reddy', 'Gynecology', 'kavita.r@hospital.com', '09:00:00', '13:00:00', '112'),
    (13, 'Dr. Siddharth Sen', 'ENT', 'siddharth.s@hospital.com', '12:00:00', '16:00:00', '113'),
    (14, 'Dr. Pooja Malhotra', 'Psychiatry', 'pooja.m@hospital.com', '10:00:00', '14:00:00', '114'),
    (15, 'Dr. Amitav Banerjee', 'Oncology', 'amitav.b@hospital.com', '09:30:00', '13:30:00', '115'),
    (16, 'Dr. Neha Kapoor', 'Pediatrics', 'neha.k@hospital.com', '11:00:00', '15:00:00', '116'),
    (17, 'Dr. Alok Nath', 'General Physician', 'alok.n@hospital.com', '12:00:00', '16:00:00', '117'),
    (18, 'Dr. Deepa Nair', 'Cardiology', 'deepa.n@hospital.com', '08:00:00', '12:00:00', '118'),
    (19, 'Dr. Manish Gupta', 'Neurology', 'manish.g@hospital.com', '10:00:00', '14:00:00', '119'),
    (20, 'Dr. Swati Ghosh', 'Dermatology', 'swati.g@hospital.com', '09:00:00', '13:00:00', '120'),
    (21, 'Dr. Tarun Saxena', 'Orthopedic', 'tarun.s@hospital.com', '11:00:00', '15:00:00', '121'),
    (22, 'Dr. Ritu Choudhury', 'ENT', 'ritu.c@hospital.com', '09:30:00', '13:30:00', '122'),
    (23, 'Dr. Nikhil Bajaj', 'Urology', 'nikhil.b@hospital.com', '12:00:00', '16:00:00', '123'),
    (24, 'Dr. Shalini Pillai', 'Gynecology', 'shalini.p@hospital.com', '10:00:00', '14:00:00', '124'),
    (25, 'Dr. Harish Bhat', 'Gastroenterology', 'harish.b@hospital.com', '08:00:00', '12:00:00', '125'),
    (26, 'Dr. Tanvi Shah', 'Endocrinology', 'tanvi.s@hospital.com', '13:00:00', '17:00:00', '126'),
    (27, 'Dr. Kunal Singhania', 'Cardiology', 'kunal.s@hospital.com', '09:00:00', '13:00:00', '127'),
    (28, 'Dr. Vandana Rao', 'Pediatrics', 'vandana.r@hospital.com', '10:00:00', '14:00:00', '128'),
    (29, 'Dr. Sameer Aggarwal', 'Pulmonology', 'sameer.a@hospital.com', '11:00:00', '15:00:00', '129'),
    (30, 'Dr. Pradeep Mishra', 'Nephrology', 'pradeep.m@hospital.com', '09:30:00', '12:30:00', '130'),
    (31, 'Dr. Smita Kulkarni', 'Ophthalmology', 'smita.k@hospital.com', '12:00:00', '16:00:00', '131'),
    (32, 'Dr. Gaurav Dubey', 'Rheumatology', 'gaurav.d@hospital.com', '08:00:00', '12:00:00', '132'),
    (33, 'Dr. Divya Menon', 'Psychiatry', 'divya.m@hospital.com', '10:00:00', '14:00:00', '133'),
    (34, 'Dr. Ashish Trivedi', 'General Surgery', 'ashish.t@hospital.com', '11:00:00', '15:00:00', '134'),
    (35, 'Dr. Bina Chawla', 'Pathology', 'bina.c@hospital.com', '09:00:00', '13:00:00', '135'),
    (36, 'Dr. Suresh Ranganathan', 'Cardiology', 'suresh.r@hospital.com', '12:00:00', '16:00:00', '136'),
    (37, 'Dr. Payal Sengupta', 'Dermatology', 'payal.s@hospital.com', '10:00:00', '14:00:00', '137'),
    (38, 'Dr. Mohit Chauhan', 'Orthopedic', 'mohit.c@hospital.com', '08:30:00', '12:30:00', '138'),
    (39, 'Dr. Kiran Deshpande', 'Gynecology', 'kiran.d@hospital.com', '13:00:00', '17:00:00', '139'),
    (40, 'Dr. Chetan Bhagat', 'Neurology', 'chetan.b@hospital.com', '09:00:00', '13:00:00', '140');
    `;

    db.query(createdoctor, (err) => {
        if (err) return console.log("❌ doctor Table Error:", err.message);
        db.query(createpatient, (err2) => {
            if (err2) return console.log("❌ patient Table Error:", err2.message);
            db.query(createAppointment, (err3) => {
                if (err3) return console.log("❌ Appointment Table Error:", err3.message);
                db.query(seeddoctors, (err4) => {
                    if (err4) return console.log("❌ Seed doctors Error:", err4.message);
                    console.log("✅ 40 doctors Seeded Successfully!");
                });
            });
        });
    });
}

// HEALTH CHECK (for Render)
app.get("/health", (req, res) => {
    db.query("SELECT 1", (err) => {
        if (err) return res.status(500).json({ status: "error", error: err.message });
        res.json({ status: "ok" });
    });
});

/* ---------------- ADMIN AUTH MIDDLEWARE ---------------- */
// Password: 123456 — required for Add doctor, Delete patient
function adminAuth(req, res, next) {
    const password = req.headers["x-admin-password"];
    if (password === "123456") {
        next();
    } else {
        res.status(401).json({ error: "Unauthorized. Wrong admin password." });
    }
}

/* ---------------- doctor APIs ---------------- */

// GET ALL doctorS
app.get("/doctors", (req, res) => {
    db.query("SELECT * FROM doctor", (err, result) => {
        if (err) {
            console.log(err);
            res.status(500).json({ error: err.message });
        } else {
            res.json(result);
        }
    });
});

// ADD doctor — requires admin password header
app.post("/adddoctor", adminAuth, (req, res) => {
    const {
        name,
        specialization,
        email,
        availability_from,
        availability_to,
        room_no
    } = req.body;

    db.query(
        "INSERT INTO doctor (name, specialization, email, availability_from, availability_to, room_no) VALUES (?,?,?,?,?,?)",
        [name, specialization, email, availability_from, availability_to, room_no],
        (err) => {
            if (err) {
                console.log(err);
                res.status(500).send(err.message);
            } else {
                res.send("doctor Added Successfully");
            }
        }
    );
});

// CHECK doctor AVAILABILITY on a given date
app.get("/checkAvailability", (req, res) => {
    const { doctor_id, date } = req.query;
    if (!doctor_id || !date) {
        return res.status(400).json({ error: "doctor_id and date are required" });
    }
    db.query(
        "SELECT COUNT(*) AS count FROM appointment_details WHERE doctor_id = ? AND appointment_date = ?",
        [doctor_id, date],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            const available = result[0].count === 0;
            res.json({ available, appointments_on_date: result[0].count });
        }
    );
});

/* ---------------- patient APIs ---------------- */

// GET ALL patientS
app.get("/patients", (req, res) => {
    db.query("SELECT * FROM patient", (err, result) => {
        if (err) {
            console.log(err);
            res.status(500).json({ error: err.message });
        } else {
            res.json(result);
        }
    });
});

// SEARCH patientS by name or disease
app.get("/searchpatient", (req, res) => {
    const keyword = "%" + (req.query.q || "") + "%";
    db.query(
        "SELECT * FROM patient WHERE name LIKE ? OR disease LIKE ?",
        [keyword, keyword],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(result);
        }
    );
});

// DELETE patient — requires admin password header
app.delete("/deletepatient/:id", adminAuth, (req, res) => {
    db.query(
        "DELETE FROM patient WHERE patient_id = ?",
        [req.params.id],
        (err) => {
            if (err) {
                console.log(err);
                res.status(500).send(err.message);
            } else {
                res.send("patient Deleted Successfully");
            }
        }
    );
});

/* ---------------- APPOINTMENT APIs ---------------- */

// GET ALL APPOINTMENTS — with patient name and doctor name (JOIN)
app.get("/appointments", (req, res) => {
    db.query(
        `SELECT 
            a.appointment_id,
            a.appointment_date,
            a.bill_amount,
            p.patient_id,
            p.name      AS patient_name,
            p.disease,
            d.doctor_id,
            d.name      AS doctor_name,
            d.specialization
         FROM appointment_details a
         JOIN patient p ON a.patient_id = p.patient_id
         JOIN doctor  d ON a.doctor_id  = d.doctor_id
         ORDER BY a.appointment_date DESC`,
        (err, result) => {
            if (err) {
                console.log(err);
                res.status(500).json({ error: err.message });
            } else {
                res.json(result);
            }
        }
    );
});

/* ---------------- BOOK APPOINTMENT (MAIN LOGIC) ---------------- */

app.post("/bookAppointment", (req, res) => {

    const {
        pname,
        gender,
        age,
        disease,
        blood_group,
        doctor_id,
        date,
        bill
    } = req.body;

    // STEP 1: Insert patient
    const patientSql =
        "INSERT INTO patient (name, gender, age, disease, join_date, blood_group) VALUES (?,?,?,?,CURDATE(),?)";

    db.query(
        patientSql,
        [pname, gender, age, disease, blood_group],
        (err, result) => {

            if (err) {
                console.log(err);
                res.status(500).send(err.message);
                return;
            }

            const patient_id = result.insertId;

            // STEP 2: Insert Appointment
            const appointmentSql =
                "INSERT INTO appointment_details (patient_id, doctor_id, appointment_date, bill_amount) VALUES (?,?,?,?)";

            db.query(
                appointmentSql,
                [patient_id, doctor_id, date, bill],
                (err2) => {
                    if (err2) {
                        console.log(err2);
                        res.status(500).send(err2.message);
                    } else {
                        res.send("✅ Appointment Booked Successfully");
                    }
                }
            );
        }
    );
});

/* ---------------- CANCEL APPOINTMENT ---------------- */
app.delete("/deleteAppointment/:id", (req, res) => {
    db.query(
        "DELETE FROM appointment_details WHERE appointment_id = ?",
        [req.params.id],
        (err) => {
            if (err) {
                console.log(err);
                res.status(500).send(err.message);
            } else {
                res.send("Appointment Cancelled");
            }
        }
    );
});

/* ---------------- DASHBOARD STATS ---------------- */
app.get("/stats", (req, res) => {
    db.query(
        `SELECT
            (SELECT COUNT(*) FROM doctor) AS total_doctors,
            (SELECT COUNT(*) FROM patient) AS total_patients,
            (SELECT COUNT(*) FROM appointment_details) AS total_appointments,
            (SELECT IFNULL(SUM(bill_amount),0) FROM appointment_details) AS total_revenue`,
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(result[0]);
        }
    );
});


/* ---------------- SERVER START ---------------- */

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});