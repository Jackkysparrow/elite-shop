const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* MongoDB Connect */
mongoose.connect("mongodb://127.0.0.1:27017/EliteShopDB")
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* User Schema */
const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    password:String
});

const User = mongoose.model("User", userSchema);


/* Registration API */
app.post("/register", async (req, res) => {

    const user = new User(req.body);
    await user.save();

    res.send("User Registered Successfully");

});


/* Login API */
app.post("/login", async (req, res) => {

    const { email, password } = req.body;

    try {

        const user = await User.findOne({ email });

        if (!user) return res.send("User Not Found");

        if (user.password !== password)
            return res.send("Wrong Password");

        res.send("Login Successful");

    } catch (err) {
        res.send("Server Error");
    }

});


/* Server Start */
app.listen(5000, ()=>{
    console.log("Server Running on Port 5000");
});
