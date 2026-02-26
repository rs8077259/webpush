import express from "express";

const app = express();
app.set('view engine','ejs')
const port = 3000;


app.get('/',(req,res)=>{
    res.render('index')
})
app.use(express.static('public'))

app.listen(port,()=>{
    console.log(`listning to port ${port}`)
})