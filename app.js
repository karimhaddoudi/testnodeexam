
//importer les modules nécessaires pour créer un serveur HTTP et une application Express

const http = require("http");
const express = require("express");

//importer le module Mongoose pour se connecter à la base de données MongoDB
const mongodb = require("mongoose");
const dbconnection = require("./config/db.json");

//importer les routes pour les employés
const employeRoute = require("./routes/employeRoute");
//importer le module path pour gérer les chemins de fichiers
const path =require('path');

const {getsalarysup} = require("./controller/employeController");


//se connecter à la base de données MongoDB en utilisant Mongoose
  try {
 mongodb.connect(dbconnection.url, console.log("database connected"));
} catch (err) {
  console.log(err);
}


//créer une application Express

const app = express();
 
//configurer l'application pour utiliser le moteur de template Twig et définir le répertoire des vues

app.set('views',path.join(__dirname,"views" ));
app.set("view engine","twig")

//transforme le JSON en objet JavaScript : c'est un middl 
app.use(express.json());
app.use("/employe", employeRoute);

//créer un serveur HTTP en utilisant l'application Express et écouter sur le port 3000
const server = http.createServer(app, console.log("server is run"));


const io= require("socket.io")(server)
 //envoyer un message à tous les clients connectés lorsque l'utilisateur se connecte
io.on("connection",async(socket)=>{
    io.emit('msg',"a user connected")
  
    //envoyer le résultat de la fonction getsalarysup() à tous les clients connectés lorsque l'utilisateur se connecte
const res = await getsalarysup();
        socket.emit('max', res);

    
//écouter les événements 'msg1'  envoyés par les clients et les diffuser à tous les clients connectés
socket.on('msg1',(data)=>{
io.emit('msg1',data)

})
//écouter les événements 'typ' envoyés par les clients et les diffuser à tous les clients connectés sauf celui qui a envoyé l'événement
socket.on('typ',(data)=>{
socket.broadcast.emit('typ',data)

})

  socket.on("disconnect",()=>{
    io.emit('msg',"user disconnected")

    console.log("user disconnected")
  })

});



server.listen(3000);
