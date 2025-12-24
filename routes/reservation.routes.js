const express = require('express');
const router = express.Router({ mergeParams: true });

const Catway = require('../models/catway.model');
const Reservation = require('../models/reservation.model');
const auth = require('../middlewares/auth.middleware');

// ------------------------------------------------------------

router.get('/all', auth, async (req, res) => {
    const reservations = await Reservation.find();
    res.json(reservations);
});// Afficher TOUTES les réservations

// ------------------------------------------------------------

router.get('/', async (req, res) => {
    const reservations = await Reservation.find({ catwayId: req.params.id });
    res.json(reservations);
}); // Afficher les reservations du Cat par ID
// GET /catways/:id/reservations

// ------------------------------------------------------------

router.get('/:idReservation', async (req, res) => {
    const reservation = await Reservation.findOne({
        _id: req.params.idReservation,
        catwayId: req.params.id
    });
    res.json(reservation);
}); // Détails d'une reservation
// GET /catways/:id/reservations/:idReservation

// ------------------------------------------------------------

router.post('/', auth, async (req, res) => {
    const catway = await Catway.findById(req.params.id);
    if (!catway) return res.status(404).json({ message: 'Catway introuvable' });

    const reservation = new Reservation({
        catwayId: catway._id,
        catwayNumber: catway.catwayNumber,
        clientName: req.body.clientName,
        boatName: req.body.boatName,
        checkIn: req.body.checkIn,
        checkOut: req.body.checkOut
    });

    await reservation.save();
    res.json(reservation);
}); // Créer une reservation pour ce Cat
// POST /catways/:id/reservations

// ------------------------------------------------------------

router.delete('/:idReservation', auth, async (req, res) => {
    await Reservation.findOneAndDelete({
        _id: req.params.idReservation,
        catwayId: req.params.id
    });
    res.json({ message: 'Réservation supprimée' });
}); // Supprimer une réservation
// DELETE /catways/:id/reservations/:idReservation

// ------------------------------------------------------------

module.exports = router;