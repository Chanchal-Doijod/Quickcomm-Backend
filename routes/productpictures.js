var express = require('express');
var router = express.Router();
var upload = require('./multer');
var pool = require('./pool');
router.post('/submit_product_pictures', upload.array('filenames', 10), function (req, res, next) {
    try {
        const filenames = req.files.map(file => file.filename);
        pool.query(
            "INSERT INTO productpictures (categoryid, subcategoryid, brandid, productid, productdetailid, filenames, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
            [
                req.body.categoryid, req.body.subcategoryid, req.body.brandid, req.body.productid,
                req.body.productdetailid, JSON.stringify(filenames), req.body.created_at, req.body.updated_at
            ],
            function (error, result) {
                if (error) {
                    console.log('Database error:', error);
                    console.log('Response status:', 500); // Debugging status code
                    res.status(500).json({ message: 'Database Error. Please contact the backend team.', status: false });
                } else {
                    console.log('Response status:', 200); // Debugging status code
                    res.status(200).json({ message: 'Product Pictures Submitted Successfully', status: true });
                }
            }
        );
    } catch (e) {
        console.log('Server error:', e);
        console.log('Response status:', 500); // Debugging status code
        res.status(500).json({ message: 'Severe error on server. Please contact the backend team.', status: false });
    }
});


// Route to fetch product pictures by product detail ID
router.post('/get_pictures_by_productdetailid', function (req, res, next) {
    try {
        pool.query(
            "SELECT * FROM productpictures WHERE productdetailid = ?",
            [req.body.productdetailid],
            function (error, result) {
                if (error) {
                    console.log(error);
                    res.status(500).json({ message: 'Database Error. Please contact the backend team.', status: false });
                } else {
                    res.status(200).json({ data: result, message: 'Product Pictures Fetched Successfully', status: true });
                }
            }
        );
    } catch (e) {
        console.log(e);
        res.status(500).json({ message: 'Severe error on server. Please contact the backend team.', status: false });
    }
});

// Route to delete a product picture
router.post('/delete_product_picture', function (req, res, next) {
    try {
        pool.query(
            "DELETE FROM productpictures WHERE productpictureid = ?",
            [req.body.productpictureid],
            function (error, result) {
                if (error) {
                    console.log(error);
                    res.status(500).json({ message: 'Database Error. Please contact the backend team.', status: false });
                } else {
                    res.status(200).json({ message: 'Product Picture Deleted Successfully', status: true });
                }
            }
        );
    } catch (e) {
        console.log(e);
        res.status(500).json({ message: 'Severe error on server. Please contact the backend team.', status: false });
    }
});

module.exports = router;
