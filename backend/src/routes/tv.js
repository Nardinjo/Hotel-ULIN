const express=require("express");
const router=express.Router();
const db=require("../database/database");

router.get("/:deviceId",(req,res)=>{

db.get(

`SELECT
d.device_id,
d.ip,
d.mac,
d.model,
d.manufacturer,
d.android_version,
d.launcher_version,
d.online,
d.last_seen,

h.id hotel_id,
h.name hotel_name,

r.room_number,
r.floor,
r.type

FROM devices d

LEFT JOIN hotels h
ON h.id=d.hotel_id

LEFT JOIN rooms r
ON r.id=d.room_id

WHERE d.device_id=?`,

[req.params.deviceId],

(err,row)=>{

if(err) return res.status(500).json(err);

res.json(row||{});

});

});

module.exports=router;
