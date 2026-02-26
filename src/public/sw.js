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