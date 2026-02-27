const mongoose = require('mongoose')

const Product = new mongoose.Schema({
    name : {
        typeof : String,
    },
    price : {
        typeof : Number,
    },
    description : String,
    imageUrl : String
})

module.exports = new mongoose.model('Products',Product);