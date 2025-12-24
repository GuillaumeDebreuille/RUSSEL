const express = require('express');
const router = express.Router(); // mini-routeur dédié aux users
const User = require('../models/user.model');
const bcrypt = require('bcrypt'); // pour chiffrer 
const jwt = require('jsonwebtoken'); // pour créer un token


// ------------------------------------------------------------
// Créer un utilisateur (POST)

router.post('/', async (req, res) => {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    // Chiffrement bcrypt

    const user = new User({
        email: req.body.email,
        password: hashedPassword
    }); // Création objet utilisateur (mdp chiffré)

    await user.save(); // Sauvegarde MangoDB
    res.json(user);
});


// ------------------------------------------------------------
// Login

router.post('/login', async (req, res) => {
    const user = await User.findOne({ email: req.body.email }); // Recherche mail
    if (!user) return res.status(401).json({ message: 'User not found' }); // Si email incorrect

    const valid = await bcrypt.compare(req.body.password, user.password); // Compare mdp saisi avec chiffré en bdd
    if (!valid) return res.status(401).json({ message: 'Wrong password' }); // Si mdp faux

    const token = jwt.sign({ userId: user._id }, 'SECRET_KEY'); // Création token qui contien l'id utilisateur
    res.json({ token }); // renvoi token au client
});


// ------------------------------------------------------------
// Modifier un utilisateur

router.patch('/:id', async (req, res) => {
    const update = {};
    if (req.body.email) update.email = req.body.email;
    if (req.body.password) update.password = await bcrypt.hash(req.body.password, 10);

    const user = await User.findByIdAndUpdate(req.params.id, update, { new: true });
    res.json(user);
});


// ------------------------------------------------------------
// Supprimer un utilisateur

router.delete('/:id', async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Utilisateur supprimé' });
});

// ------------------------------------------------------------


module.exports = router;
