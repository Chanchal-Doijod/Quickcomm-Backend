var express = require('express');
var router = express.Router();
var upload = require('./multer'); // Assuming this file contains multer configuration
var pool = require('./pool'); // Your database connection setup

// Route to submit a new bank and other offer
router.post('/submit_bank_offer', upload.single('offerfile'), function (req, res, next) {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded.', status: false });
        }

        const { status } = req.body;
        const offerFile = req.file.filename;

        // Check if there's already an active offer
        pool.query('SELECT * FROM bankandotheroffers WHERE status = "active" LIMIT 1', function (error, result) {
            if (error) {
                console.error("Database Error:", error);
                return res.status(500).json({ message: 'Database Error, please contact the backend team...', status: false });
            }

            if (result.length > 0) {
                // Update existing active offer to expire
                pool.query('UPDATE bankandotheroffers SET status = "expired" WHERE bankofferid = ?', [result[0].bankofferid], function (updateError) {
                    if (updateError) {
                        console.error("Database Error:", updateError);
                        return res.status(500).json({ message: 'Database Error, please contact the backend team...', status: false });
                    }
                    
                    // Insert new offer data
                    insertNewOffer();
                });
            } else {
                // No active offer, just insert the new one
                insertNewOffer();
            }
        });

        function insertNewOffer() {
            pool.query(
                'INSERT INTO bankandotheroffers (status, filenames) VALUES (?, ?)',
                [status, offerFile],
                function (error, result) {
                    if (error) {
                        console.error("Database Error:", error);
                        return res.status(500).json({ message: 'Database Error, please contact the backend team...', status: false });
                    }
                    res.status(200).json({ message: 'Offer saved successfully...', status: true });
                }
            );
        }
    } catch (e) {
        console.error("Server Error:", e);
        res.status(500).json({ message: 'Severe error on server, please contact the backend team...', status: false });
    }
});

// Route to display all offers
router.get('/display_all_offers', function (req, res, next) {
    try {
        pool.query(
            'SELECT * FROM bankandotheroffers',
            function (error, result) {
                if (error) {
                    console.error("Database Error:", error);
                    return res.status(500).json({ message: 'Database Error, please contact the backend team...', status: false });
                }
                res.status(200).json({ message: 'Success...', data: result, status: true });
            }
        );
    } catch (e) {
        console.error("Server Error:", e);
        res.status(500).json({ message: 'Severe error on server, please contact the backend team...', status: false });
    }
});

// Route to delete an offer
router.post('/delete_offer', function (req, res, next) {
    try {
        pool.query(
            'DELETE FROM bankandotheroffers WHERE bankofferid = ?',
            [req.body.bankofferid],
            function (error, result) {
                if (error) {
                    console.error("Database Error:", error);
                    return res.status(500).json({ message: 'Database Error, please contact the backend team...', status: false });
                }
                res.status(200).json({ message: 'Offer deleted successfully...', status: true });
            }
        );
    } catch (e) {
        console.error("Server Error:", e);
        res.status(500).json({ message: 'Severe error on server, please contact the backend team...', status: false });
    }
});

module.exports = router;
