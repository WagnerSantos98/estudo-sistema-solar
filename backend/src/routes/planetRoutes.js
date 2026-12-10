const express = require('express');
const router = express.Router();
const planetController = require('../controllers/planetController');

// Rota para obter informações de um planeta específico (também aceita "sol" e "lua")
router.get('/planet/:planetName', planetController.getPlanet);

// Rota para obter informações de todos os planetas
router.get('/planets', planetController.getAllPlanets);

// Rota para obter informações do Sol
router.get('/sun', planetController.getSun);

// Rota para obter a posição dos corpos no céu do observador (?lat=&lon=&elev=)
router.get('/sky', planetController.getSkyPositions);

// Rota para obter a quantidade de corpos conhecidos do Sistema Solar
router.get('/knowncount', planetController.getKnownCount);

module.exports = router;
