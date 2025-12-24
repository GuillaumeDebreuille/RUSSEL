const jwt = require('jsonwebtoken');



module.exports = (req, res, next) => {
    const token = req.headers.authorization; // récupère le token envoyé 

    
    if (!token) {
        return res.status(401).json({ message: 'Token manquant' });
    } // si aucun token => 401 Unauthorized

    try {
        const decoded = jwt.verify(token, 'SECRET_KEY'); // verif si token bon et signé
        req.userId = decoded.userId; // recup id depuis le token
        next(); // autorisation ok 
    } catch (err) {
        return res.status(401).json({ message: 'Token invalide' });
    } // si token expiré, modifié ou faux
};