const express = require('express');
const { MongoClient } = require('mongodb');
const app = express();
require('dotenv').config();
const { Product } = require('./model');

app.use(express.json())

// database connection

let test;
let connection = async () => {
    test = await MongoClient.connect(process.env.Connect);
    console.log('db connected successfully');

}
connection()


// routes

app.get('api/products', async (req, res) => {
    try {
        let data = await Product.find().toArray();
        res.status(200).json(data)
    }
    catch {
        res.status(401).json({ message: "No Data inserted" })
    }

});


app.post('api/products', async (req, res) => {
    try {
        let { name , price , description , imageUrl} = req.body;
        let record = {
            name,
            price,
            description,
            imageUrl
        };
        await Product.save(record);
        res.status(201).json({message : 'Successfully data created'})
    }
    catch{
        res.status(301).json({message : 'data is not created'})
    }
})


app.listen(process.env.Port, () => {
    console.log("server is running at", process.env.Port);
})        