const express = require("express");
const router = express.Router();
const db = require("../database/database");

router.get("/", (req, res) => {
  db.all(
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
      h.name AS hotel,
      r.room_number AS room
    FROM devices d
    LEFT JOIN hotels h ON h.id=d.hotel_id
    LEFT JOIN rooms r ON r.id=d.room_id
    ORDER BY h.name,r.room_number`,
    [],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
});

router.get("/:id", (req, res) => {
  db.get(
    "SELECT * FROM devices WHERE device_id=?",
    [req.params.id],
    (err, row) => {
      if (err) return res.status(500).json(err);
      res.json(row || {});
    }
  );
});

module.exports = router;
