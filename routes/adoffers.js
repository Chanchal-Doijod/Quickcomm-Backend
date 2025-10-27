var express = require('express');
var router = express.Router();
var upload = require('./multer');  // Adjust path if necessary
var pool = require('./pool');  // Adjust path if necessary

// Route to submit ad offers
router.post('/submit_ad_offers', upload.array('filenames', 5), function (req, res, next) {
    try {
        // Extract filenames from uploaded files
        const filenames = req.files.map(file => file.filename);

        // Extract fields from request body
        const { categoryid, subcategoryid, brandid, productid, productdetailid } = req.body;

        // Check if all required fields are provided
        if (!categoryid || !subcategoryid || !brandid || !productid || !productdetailid) {
            return res.status(400).json({ message: 'Missing required fields', status: false });
        }

        // Insert data into adoffers table
        pool.query(
            "INSERT INTO adoffers (categoryid, subcategoryid, brandid, productid, productdetailid, filenames) VALUES (?, ?, ?, ?, ?, ?)",
            [categoryid, subcategoryid, brandid, productid, productdetailid, JSON.stringify(filenames)],
            function (error, result) {
                if (error) {
                    // Log the detailed error message
                    console.error('Database error during ad offers submission:', error);
                    res.status(500).json({ message: 'Database Error. Please contact the backend team.', status: false });
                } else {
                    res.status(200).json({ message: 'Ad Offers Submitted Successfully', status: true });
                }
            }
        );
    } catch (e) {
        // Log the server-side error
        console.error('Server error during ad offers submission:', e);
        res.status(500).json({ message: 'Severe error on server. Please contact the backend team.', status: false });
    }
});

// Route to fetch ad offers by product detail ID
router.post('/get_offers_by_productdetailid', function (req, res, next) {
    try {
        pool.query(
            "SELECT * FROM adoffers WHERE productdetailid = ?",
            [req.body.productdetailid],
            function (error, result) {
                if (error) {
                    console.log(error);
                    res.status(500).json({ message: 'Database Error. Please contact the backend team.', status: false });
                } else {
                    res.status(200).json({ data: result, message: 'Ad Offers Fetched Successfully', status: true });
                }
            }
        );
    } catch (e) {
        console.log(e);
        res.status(500).json({ message: 'Severe error on server. Please contact the backend team.', status: false });
    }
});

// Route to delete an ad offer
router.post('/delete_ad_offer', function (req, res, next) {
    try {
        pool.query(
            "DELETE FROM adoffers WHERE adoffersid = ?",
            [req.body.adoffersid],
            function (error, result) {
                if (error) {
                    console.log(error);
                    res.status(500).json({ message: 'Database Error. Please contact the backend team.', status: false });
                } else {
                    res.status(200).json({ message: 'Ad Offer Deleted Successfully', status: true });
                }
            }
        );
    } catch (e) {
        console.log(e);
        res.status(500).json({ message: 'Severe error on server. Please contact the backend team.', status: false });
    }
});

module.exports = router;
