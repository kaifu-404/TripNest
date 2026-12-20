const mongoose = require("mongoose");
const {Schema}=mongoose;
const ListingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    image: {
        filename: String,
        url: String
    },

    price: Number,

    location: String,

    country: String,
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:"Review",//modele
        },
    ]
});

const Listing = mongoose.model("Listing", ListingSchema);

module.exports = Listing;