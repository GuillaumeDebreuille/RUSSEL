const express = require('express');
const router = express.Router();
const Catway = require('../models/catway.model');
const auth = require('../middlewares/auth.middleware');


router.get('/', async (req, res) => {
    const catways = await Catway.find();
    res.json(catways);
}); // Récupère et lit TOUS les catways depuis la base (JSON)

router.get('/:id', async (req, res) => {
    const catway = await Catway.findById(req.params.id);
    res.json(catway);
}); // Récupère et lit UN SEUL catways (Json + ID)

router.patch('/:id', auth, async (req, res) => {
    const catway = await Catway.findByIdAndUpdate(
        req.params.id,
        { catwayState: req.body.catwayState },
        { new: true }
    );
    res.json(catway);
});// Modifier un Catway avec un id 

router.post('/', auth, async (req, res) => {
    const catway = new Catway(req.body);
    await catway.save();
    res.json(catway);
}); // Création d'un Catway 

router.delete('/:id', auth, async (req, res) => {
    await Catway.findByIdAndDelete(req.params.id);
    res.json({ message: 'Catway supprimé' });
}); // Delate un Catway


module.exports = router;
