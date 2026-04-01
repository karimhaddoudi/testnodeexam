const mongo = require("mongoose");
const schema = mongo.Schema;

// create schema emloye

const employe = new schema({
  fullname: String,
  rank: Number,
  salary: Number,
  
});

module.exports = mongo.model("employe", employe);
