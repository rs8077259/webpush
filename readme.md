# Implimentaion of pwa and web push message

#not used fibase

this micro project is just an implimentation of pwa and webpush notification

### library used
- express
- web-push
- ejs



code to conider

`index.ejs`
```javascript
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
}

const applicationServerPublicKey = "BFbwab5cLM7Ei1vJcZ6uvQ0H-tV5fsp4BXI2-uYMzoyU2RRfHkmvHLNCTXRPPp-g8VScHpiRcekHRIZH0WCralA"
const applicationServerKey = urlBase64ToUint8Array(applicationServerPublicKey)
navigator.serviceWorker.ready.then(ready => {
    navigator.serviceWorker.getRegistration().then(reg => {
        reg.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: applicationServerKey
        }).then(sub => {
            console.log(JSON.stringify(sub))
        })
    })
})


```
register service worker and gen a subscription obj



#### sw.js

```js
self.addEventListener("install",event=>{
    console.log("install event in service worker fired")
})

self.addEventListener("active",event=>{
    console.log("active event fired")
})

self.addEventListener('push',event=>{
    const title =  event.data.text();
    event.waitUntil(
        self.registration.showNotification(title)
    )
})
```

#### web-push
this is server side thing
```js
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
```