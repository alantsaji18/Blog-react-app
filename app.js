const Express = require("express");
const Mongoose = require("mongoose");
const Bcrypt = require("bcrypt");
const Cors = require("cors");
const Jwt = require("jsonwebtoken");
const userModel = require("./models/users.js")

let app = Express();

app.use(Express.json())
app.use(Cors())


Mongoose.connect("mongodb://alant:alant1234@ac-tctpzef-shard-00-00.utn8wsv.mongodb.net:27017,ac-tctpzef-shard-00-01.utn8wsv.mongodb.net:27017,ac-tctpzef-shard-00-02.utn8wsv.mongodb.net/blogAppdb?ssl=true&replicaSet=atlas-4l5wfc-shard-0&authSource=admin&appName=Cluster0").then
   (() => console.log("MongoDB Connected ✅")).catch(
      err => console.log("Error ❌", err));

app.post('/signup', async (req, res) => {

   let input = req.body;
   let hashedPassword = Bcrypt.hashSync(req.body.password, 10)
   console.log(hashedPassword)
   req.body.password = hashedPassword

   userModel.find({ email: req.body.email }).then((items) => {
      if (items.length > 0) {
         res.send({ message: "User Already Exists" })
      }
      else {
         let result = new userModel(input)
         result.save()
         res.json({ "Status": "Success" })

      }
   }).catch((error) => {
      console.log(error);
   });



})



app.listen(3030, () => {
   console.log("Server Started")

})

