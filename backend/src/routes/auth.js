const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../database/database");

const router = express.Router();

router.post("/login", (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required"
        });
    }

    db.get(
        "SELECT * FROM users WHERE email=? AND active=1",
        [email],
        async (err, user) => {

            if (err)
                return res.status(500).json(err);

            if (!user)
                return res.status(401).json({
                    success: false,
                    message: "Invalid credentials"
                });

            const ok = await bcrypt.compare(
                password,
                user.password_hash
            );

            if (!ok)
                return res.status(401).json({
                    success: false,
                    message: "Invalid credentials"
                });

            const token = jwt.sign(
                {
                    id: user.id,
                    email: user.email,
                    role: user.role
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: process.env.JWT_EXPIRES
                }
            );

            res.json({
                success: true,
                token,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });

        }
    );

});

module.exports = router;
