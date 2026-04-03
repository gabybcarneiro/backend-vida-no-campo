const Animal = require('../models/Animal');

exports.createAnimal = async (req, res) => {
  try {
    const { name, category, age, weight } = req.body;
    const animal = await Animal.create({ name, category, age, weight });
    res.status(201).json(animal);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getAllAnimals = async (req, res) => {
  try {
    const { category } = req.query;
    const whereClause = category ? { category } : {};
    const animals = await Animal.findAll({ where: whereClause });
    res.status(200).json(animals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAnimalById = async (req, res) => {
  try {
    const { id } = req.params;
    const animal = await Animal.findByPk(id);
    if (!animal) {
      return res.status(404).json({ error: 'Animal not found' });
    }
    res.status(200).json(animal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateAnimal = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, age, weight } = req.body;
    const animal = await Animal.findByPk(id);
    if (!animal) {
      return res.status(404).json({ error: 'Animal not found' });
    }
    await animal.update({ name, category, age, weight });
    res.status(200).json(animal);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.deleteAnimal = async (req, res) => {
  try {
    const { id } = req.params;
    const animal = await Animal.findByPk(id);
    if (!animal) {
      return res.status(404).json({ error: 'Animal not found' });
    }
    await animal.destroy();
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
