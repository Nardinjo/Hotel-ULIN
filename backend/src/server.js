const express = require("express");
const db = require("./database/database");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
const path = require("path");
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));
app.use("/auth", require("./routes/auth"));
app.use("/hotels", require("./routes/hotels"));
app.use("/assign-tv", require("./routes/assignTv"));
app.use("/device-config", require("./routes/deviceConfig"));
app.use("/unassigned-tvs", require("./routes/unassignedTVs"));
app.use("/tv", require("./routes/tv"));
app.use("/upload", require("./routes/upload"));
app.use("/dashboard", require("./routes/dashboard"));

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

const devices = new Map();
const deviceSockets = new Map();

app.use("/commands", require("./routes/commands")(deviceSockets));
app.use("/agent", require("./routes/agent")(deviceSockets));

io.on("connection", (socket) => {

    console.log("TV Connected:", socket.id);

    socket.on("register", (device) => {
        devices.set(socket.id, device);
        deviceSockets.set(device.deviceId, socket);

        db.run(
            `INSERT OR REPLACE INTO devices
            (device_id, mac, ip, launcher_version, online, last_seen)
            VALUES(?,?,?,?,1,datetime('now'))`,
            [
                device.deviceId,
                device.mac,
                device.ip,
                device.version
            ]
        );

        console.log(device);
    });

    socket.on("heartbeat", (data) => {
        devices.set(socket.id, data);
    });

    socket.on("disconnect", () => {
        const d=devices.get(socket.id);
        if(d && d.deviceId){
            deviceSockets.delete(d.deviceId);
        }
        devices.delete(socket.id);
        console.log("Disconnected:", socket.id);
    });

});

app.get("/devices", (req, res) => {
    res.json(Array.from(devices.values()));
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log("Hotel Server running on port", PORT);
});
