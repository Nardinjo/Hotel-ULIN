const express = require("express");
const router = express.Router();
const db = require("../database/database");

router.get("/", (req, res) => {
    db.all("SELECT * FROM hotels ORDER BY name", [], (err, rows) => {
        if (err) return res.status(500).json(err);
        res.json(rows);
    });
});

router.get("/:id", (req, res) => {
    db.get(
        "SELECT * FROM hotels WHERE id=?",
        [req.params.id],
        (err, row) => {
            if (err) return res.status(500).json(err);
            res.json(row || {});
        }
    );
});

router.post("/", (req, res) => {
    const {
        name,
        address,
        city,
        country,
        phone,
        email,
        website,
        logo,
        timezone
    } = req.body;

    db.run(
        `INSERT INTO hotels
        (name,address,city,country,phone,email,website,logo,timezone)
        VALUES(?,?,?,?,?,?,?,?,?)`,
        [
            name,
            address,
            city,
            country,
            phone,
            email,
            website,
            logo,
            timezone || "UTC"
        ],
        function(err){
            if(err) return res.status(500).json(err);
            res.json({
                success:true,
                id:this.lastID
            });
        }
    );
});

router.put("/:id",(req,res)=>{
    const {
        name,
        address,
        city,
        country,
        phone,
        email,
        website,
        logo,
        timezone
    }=req.body;

    db.run(
        `UPDATE hotels
         SET
         name=?,
         address=?,
         city=?,
         country=?,
         phone=?,
         email=?,
         website=?,
         logo=?,
         timezone=?
         WHERE id=?`,
        [
            name,
            address,
            city,
            country,
            phone,
            email,
            website,
            logo,
            timezone,
            req.params.id
        ],
        function(err){
            if(err) return res.status(500).json(err);
            res.json({success:true});
        }
    );
});

router.delete("/:id",(req,res)=>{
    db.run(
        "DELETE FROM hotels WHERE id=?",
        [req.params.id],
        function(err){
            if(err) return res.status(500).json(err);
            res.json({success:true});
        }
    );
});

module.exports = router;
