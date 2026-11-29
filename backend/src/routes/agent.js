const express = require("express");

module.exports = (deviceSockets) => {
  const router = express.Router();

  function send(deviceId, payload, res) {
    const socket = deviceSockets.get(deviceId);

    if (!socket) {
      return res.status(404).json({
        success: false,
        message: "TV Offline"
      });
    }

    console.log("EMIT:", JSON.stringify(payload, null, 2));
    socket.emit("command", payload);

    return res.json({
      success: true
    });
  }

  router.post("/:deviceId/reboot", (req, res) => {
    send(req.params.deviceId, { action: "reboot" }, res);
  });

  router.post("/:deviceId/launcher/restart", (req, res) => {
    send(req.params.deviceId, { action: "restart-launcher" }, res);
  });

  router.post("/:deviceId/screenshot", (req, res) => {
    send(req.params.deviceId, { action: "screenshot" }, res);
  });

  router.post("/:deviceId/branding", (req, res) => {
    send(req.params.deviceId, {
      action: "branding",
      data: req.body
    }, res);
  });

  router.post("/:deviceId/install", (req, res) => {
    send(req.params.deviceId, {
      action: "install",
      data: req.body
    }, res);
  });

  router.post("/:deviceId/uninstall", (req, res) => {
    send(req.params.deviceId, {
      action: "uninstall",
      data: req.body
    }, res);
  });

  router.post("/:deviceId/ota", (req, res) => {
    send(req.params.deviceId, {
      action: "ota",
      data: req.body
    }, res);
  });

  router.get("/:deviceId/info", (req, res) => {
    res.json({
      success: true,
      deviceId: req.params.deviceId
    });
  });

  router.get("/:deviceId/logs", (req, res) => {
    res.json({
      success: true,
      logs: []
    });
  });

  router.get("/:deviceId/heartbeat", (req, res) => {
    res.json({
      success: true,
      online: deviceSockets.has(req.params.deviceId)
    });
  });

  return router;
};