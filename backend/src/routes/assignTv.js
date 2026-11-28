const express = require("express");
const router = express.Router();
const db = require("../database/database");

router.post("/", (req, res) => {

    const { deviceId, hotelId, roomNumber, floor, roomType } = req.body;

    db.get(
        `SELECT id FROM rooms
         WHERE hotel_id=? AND room_number=?`,
        [hotelId, roomNumber],
        (err, room) => {

            if (err) return res.status(500).json(err);

            const assignDevice = (roomId) => {

                db.run(
                    `UPDATE devices
                     SET hotel_id=?,
                         room_id=?,
                         online=1,
                         last_seen=datetime('now')
                     WHERE device_id=?`,
                    [hotelId, roomId, deviceId],
                    (err2) => {

                        if (err2) return res.status(500).json(err2);

                        res.json({
                            success: true,
                            roomId
                        });

                    }
                );
            };

            if (room) {
                assignDevice(room.id);
            } else {
                db.run(
                    `INSERT INTO rooms
                    (hotel_id, room_number, floor, type, status)
                    VALUES (?, ?, ?, ?, 'vacant')`,
                    [hotelId, roomNumber, floor, roomType],
                    function(err3) {

                        if (err3) return res.status(500).json(err3);

                        assignDevice(this.lastID);
                    }
                );
            }
        }
    );
});

module.exports = router;
