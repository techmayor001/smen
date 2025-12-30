require("dotenv").config();


const express = require("express");
const app = express();
const mongoose = require("mongoose");
const mongodb = require("mongodb");


mongoose
  .connect(process.env.DB)
  .then((done) => {
    let port = process.env.PORT || 3001;
    if(port == null || port == ""){
      port = 3001
    }
    app.listen(port, () => console.log(`Server running on Port ${port}`));
    console.log("Db connected");
  })
.catch((err) => console.log(err));

app.use(express.static('public'));
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));


app.use(require("./routes/main"));
app.use(require("./routes/auth"));

// let port = process.env.PORT || 3001;
// if(port == null || port == ""){
//   port = 3001
// }


// app.listen(port, () => console.log(`Server running on Port ${port}`));