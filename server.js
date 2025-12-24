const express = require('express');

require('dotenv').config();
const mongoose = require('mongoose')
const catwayRoutes = require('./routes/catway.routes');
const reservationRoutes = require('./routes/reservation.routes');
const userRoutes = require('./routes/user.routes');
const path = require('path');

const app = express();  //Création de l'app
const port = 8080;  // Création du port



app.use(express.json()); // Lire le json et envoyer des requêtes

app.use('/users', userRoutes);

app.use('/catways/:id/reservations', reservationRoutes);
// Routes des réservations liées à un catway

app.use('/reservations', reservationRoutes);
// Route pour TOUTES les reservations

app.use('/catways', catwayRoutes);
// Lire les données JSON envoyées au serveur



// ------------------------------------------------------------
// LES ROUTES

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views/index.html'));
}); // Route Accueil

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'views/dashboard.html'));
});// Route Dashboard

app.get('/catways-page', (req, res) => {
    res.sendFile(path.join(__dirname, 'views/catways.html'));
});// Route liste Catways

app.get('/reservations-page', (req, res) => {
    res.sendFile(path.join(__dirname, 'views/reservations.html'));
}); // Route Reservations

app.get('/docs', (req, res) => {
    res.sendFile(path.join(__dirname, 'views/docs.html'));
}); // Route vers la doc

// ------------------------------------------------------------


mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connecté'))
    .catch(err => console.error(err));
// Brancher Mongo

app.listen(port, () => {
    console.log('Serveur lancé');
}); // Démarre le serveur et commence à écouter

