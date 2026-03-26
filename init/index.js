const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const Mongo_Url = "mongodb+srv://deepakkumar456992:123%40deepak@cluster0.gexspmq.mongodb.net/wanderlust";

main()
.then(()=>{
    console.log("Connected to DB");
})
.catch((err)=>{
    console.log(err);
    
});

async function main(){
    await mongoose.connect(Mongo_Url);
}

const initDB = async ()=>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({...obj,owner:"69b3ece085fb472566bdf1d1"}));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
};

initDB();