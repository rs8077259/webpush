import webpush from "web-push"


const vaidKeys = webpush.generateVAPIDKeys()
console.log(vaidKeys)