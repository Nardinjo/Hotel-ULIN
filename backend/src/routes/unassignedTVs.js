const express = require("express");
const router = express.Router();
const db = require("../database/database");

router.get("/", (req,res)=>{

    db.all(
        `SELECT
            device_id AS deviceId,
            ip,
            mac,
            launcher_version,
            online
         FROM devices
         WHERE hotel_id IS NULL
         ORDER BY last_seen DESC`,
        [],
        (err,rows)=>{
            if(err) return res.status(500).json(err);
            res.json(rows);
        }
    );

});

module.exports = router;
