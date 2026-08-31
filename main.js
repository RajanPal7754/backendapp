require('dotenv').config()
console.log("Backend and app deploy");
const express = require('express');
const app = express()

const port = 5000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/google', (req,res)=> {
    res.send('palrajan2022@gmail.com')
})
app.get('/login',(req,res) => {
    res.send('<h1> please enter your name and email Id</h1>')

})
app.get('/facebook',(req,res) => {
    res.send('This is my facebook Id')
})

app.get('/login/facebook/',(req,res) =>{
    res.send('<h3> combine two method </h3>')
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})