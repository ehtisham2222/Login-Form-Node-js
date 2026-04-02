const express = require('express');

const cors=require('cors');
const AuthRouter = require('./Routes/AuthRouter');
const ProductRouter =require('./Routes/ProductRouter');
const app = express ();
{/*fectch data from user to server like email password add in the middlewars*/}
const bodyParser = require('body-parser');
require ('dotenv').config();
require('./Models/db');
const PORT = process.env.PORT || 8080;
app.get('/ping',(req,res)=>{
    res.send('Pong');
});
app.use(bodyParser.json());
app.use(cors())
app.use('/auth',AuthRouter )
app.use('/products',ProductRouter)
app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`)
})