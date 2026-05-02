const express = require("express");
const mongoose = require("mongoose");
const urlRoutes = require("./routes/urlRoutes");

const app = express();

app.use(express.json());


mongoose.connect("mongodb://127.0.0.1:27017/urlShortener")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));
app.use("/",urlRoutes);
app.listen(5000,() => {
    console.log("Server ON 5000");
})
