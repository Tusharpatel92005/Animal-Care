const express = require('express');
const router = express.Router();
const upload = require('../middlewares/uploadMiddleware');
const { protect } = require('../middlewares/authMiddleware');
const animalCtrl = require('../controllers/animalController');


router.get('/', animalCtrl.getAnimals);
router.get('/mine', protect, animalCtrl.getMyAnimals);
router.get('/:id', animalCtrl.getAnimal);
router.post('/', protect, upload.array('photos', 5), animalCtrl.createAnimal);
router.put('/:id', protect, upload.array('photos', 5), animalCtrl.updateAnimal);
router.delete('/:id', protect, animalCtrl.deleteAnimal);


module.exports = router;