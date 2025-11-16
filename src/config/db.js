const mongoose = require("mongoose");
const config = require("./index");

function connectToDB() {
  mongoose.connect(config.dbUrl).then(() => {
    console.log("connected to Data base");
  });
}

module.exports = connectToDB;
