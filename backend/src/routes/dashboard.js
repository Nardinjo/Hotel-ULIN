const express = require("express");
const router = express.Router();
const db = require("../database/database");

router.get("/", (req, res) => {

    const result = {};

    db.get("SELECT COUNT(*) total FROM hotels", [], (e, hotels) => {

        result.hotels = hotels.total;

        db.get("SELECT COUNT(*) total FROM rooms", [], (e, rooms) => {

            result.rooms = rooms.total;

            db.get("SELECT COUNT(*) total FROM devices", [], (e, devices) => {

                result.devices = devices.total;

                db.get("SELECT COUNT(*) total FROM devices WHERE online=1", [], (e, online) => {

                    result.online = online.total;

                    result.offline = result.devices - result.online;

                    res.json(result);

                });

            });

        });

    });

});

module.exports = router;