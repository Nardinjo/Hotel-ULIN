const express = require("express");
const router = express.Router();
const db = require("../database/database");

router.get("/:deviceId", (req,res)=>{

    db.get(

`SELECT
d.device_id,
r.room_number,
r.floor,
r.type,
h.id AS hotel_id,
h.name AS hotel_name,
w.ssid,
w.password,
l.logo,
l.wallpaper,
l.theme,
l.language
FROM devices d
LEFT JOIN hotels h ON h.id=d.hotel_id
LEFT JOIN rooms r ON r.id=d.room_id
LEFT JOIN wifi w ON w.hotel_id=h.id
LEFT JOIN launcher_settings l ON l.hotel_id=h.id
WHERE d.device_id=?`,

[req.params.deviceId],

(err,row)=>{

if(err) return res.status(500).json(err);

res.json(row || {});

});

});

module.exports=router;
