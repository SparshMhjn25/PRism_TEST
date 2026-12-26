import express from "express";
import session from "express-session";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(
    session({
        secret: process.env.SESSION_SECRET || "development-secret",
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: false,
            maxAge: 1000 * 60 * 60
        }
    })
);

app.get("/", (_req, res) => {
    res.json({
        message: "Gemini PRism testing repository is running"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
