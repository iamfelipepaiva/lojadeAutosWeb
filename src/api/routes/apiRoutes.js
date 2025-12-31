// Import the Express framework
const express = require('express');
const multer = require('multer');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); 
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname); 
    }
});

// Configure Multer to expect an array of files under the field name 'fotos'
const upload = multer({ storage: storage }).array('fotos', 10); // 'fotos' MUST match formData.append('fotos', ...)

// Create a new router instance from Express, call method router on object
const router = express.Router();

// Import user-related controller functions
const userController = require('../controllers/userController');

// Import car-related controller functions - REMOVE IF IT DOESN'T WORK
const carController = require('../controllers/carController');

// Define route for user login (POST request)
router.post('/login', userController.login);

// Define route for user signup (POST request)
router.post('/signup', userController.signup);

// Define route for addition of new cars - REMOVE IF IT DOESN'T WORK
router.post('/available-cars', upload, carController.addCar);

//Keep below in case crud doesn't work
// Export the router to be used in other parts of the app

module.exports = router;