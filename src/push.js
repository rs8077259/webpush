import webpush from "web-push"

let payload = "testing and learning pwa"
const options = {
    vapidDetails: {
        subject: "mailto: rs8077259@gmail.com",
        publicKey: "BFbwab5cLM7Ei1vJcZ6uvQ0H-tV5fsp4BXI2-uYMzoyU2RRfHkmvHLNCTXRPPp-g8VScHpiRcekHRIZH0WCralA",
        privateKey: "vXBpvgH2S8tXo84PtBW2GRF5Unj_Zk9rr1PiKSGI4fU"
    }
}
const pushsub = {
    "endpoint": "https://updates.push.services.mozilla.com/wpush/v2/gAAAAABpo...",
    "expirationTime": null,
    "keys": {
        "auth": "8qCkEYtsY2rexFV3...",
        "p256dh": "BKv-Kaf7P4b_YTn_KF......"
    }
}
webpush.sendNotification(pushsub,payload,options)