const express = require("express");
const router = express.Router();

module.exports = (deviceSockets) => {

    router.post("/:deviceId", (req,res)=>{

        const socket=deviceSockets.get(req.params.deviceId);

        if(!socket){

            return res.status(404).json({
                success:false,
                message:"TV Offline"
            });

        }

        socket.emit("takeScreenshot");

        res.json({
            success:true
        });

    });

    return router;

};