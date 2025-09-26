const asyncHandler = require('express-async-handler');
const Animal = require('../models/Animal');


exports.createAnimal = asyncHandler(async (req, res) => {
const { name, species, age, description } = req.body;
const photos = (req.files || []).map(f => `/uploads/${f.filename}`);
const animal = await Animal.create({ name, species, age, description, owner: req.user._id, photos });
res.status(201).json(animal);
});


exports.getAnimals = asyncHandler(async (req, res) => {
const animals = await Animal.find().populate('owner', 'name email');
res.json(animals);
});


exports.getMyAnimals = asyncHandler(async (req, res) => {
const animals = await Animal.find({ owner: req.user._id });
res.json(animals);
});


exports.getAnimal = asyncHandler(async (req, res) => {
const animal = await Animal.findById(req.params.id).populate('owner', 'name email');
if (!animal) {
res.status(404);
throw new Error('Animal not found');
}
res.json(animal);
});


exports.updateAnimal = asyncHandler(async (req, res) => {
const animal = await Animal.findById(req.params.id);
if (!animal) { res.status(404); throw new Error('Not found'); }
if (!animal.owner.equals(req.user._id) && req.user.role !== 'admin') { res.status(403); throw new Error('Forbidden'); }
const photos = (req.files || []).map(f => `/uploads/${f.filename}`);
animal.name = req.body.name || animal.name;
animal.species = req.body.species || animal.species;
animal.age = req.body.age || animal.age;
animal.description = req.body.description || animal.description;
if (photos.length) animal.photos = animal.photos.concat(photos);
await animal.save();
res.json(animal);
});


exports.deleteAnimal = asyncHandler(async (req, res) => {
const animal = await Animal.findById(req.params.id);
if (!animal) { res.status(404); throw new Error('Not found'); }
if (!animal.owner.equals(req.user._id) && req.user.role !== 'admin') { res.status(403); throw new Error('Forbidden'); }
await animal.remove();
res.json({ message: 'Deleted' });
});