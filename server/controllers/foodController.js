const Food = require('../models/foodModel');

// @desc    Fetch all food items
// @route   GET /api/food
// @access  Public
const getFoods = async (req, res) => {
    try {
        const foods = await Food.find({});
        res.json(foods);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch single food item
// @route   GET /api/food/:id
// @access  Public
const getFoodById = async (req, res) => {
    try {
        const food = await Food.findById(req.params.id);

        if (food) {
            res.json(food);
        } else {
            res.status(404).json({ message: 'Food item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a food item
// @route   POST /api/food
// @access  Private/Admin
const createFood = async (req, res) => {
    try {
        const { name, price, description, image, category } = req.body;
        const food = new Food({
            name: name || 'Sample Name',
            price: price || 0,
            user: req.user._id,
            image: image || '/images/sample.jpg',
            category: category || 'Sample Category',
            countInStock: 0,
            numReviews: 0,
            description: description || 'Sample Description',
        });

        const createdFood = await food.save();
        res.status(201).json(createdFood);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a food item
// @route   PUT /api/food/:id
// @access  Private/Admin
const updateFood = async (req, res) => {
    try {
        const { name, price, description, image, category, countInStock } = req.body;

        const food = await Food.findById(req.params.id);

        if (food) {
            food.name = name || food.name;
            food.price = price || food.price;
            food.description = description || food.description;
            food.image = image || food.image;
            food.category = category || food.category;
            food.countInStock = countInStock || food.countInStock;

            const updatedFood = await food.save();
            res.json(updatedFood);
        } else {
            res.status(404).json({ message: 'Food item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a food item
// @route   DELETE /api/food/:id
// @access  Private/Admin
const deleteFood = async (req, res) => {
    try {
        const food = await Food.findById(req.params.id);

        if (food) {
            await food.deleteOne();
            res.json({ message: 'Food item removed' });
        } else {
            res.status(404).json({ message: 'Food item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getFoods,
    getFoodById,
    createFood,
    updateFood,
    deleteFood,
};
