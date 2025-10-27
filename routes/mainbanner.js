var express = require('express');
var router = express.Router();
var upload = require('./multer'); // Assuming this file contains multer configuration
var pool = require('./pool'); // Your database connection setup

// Route to submit a new banner
router.post('/banner_submit', upload.single('bannerimage'), function (req, res, next) {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded.', status: false });
        }

        const { status } = req.body;
        const bannerImage = req.file.filename;

        // Check if there's already an active banner
        pool.query('SELECT * FROM mainbanner WHERE status = "show" LIMIT 1', function (error, result) {
            if (error) {
                console.error("Database Error:", error);
                return res.status(500).json({ message: 'Database Error, please contact the backend team...', status: false });
            }

            if (result.length > 0) {
                // Update existing active banner to expire
                pool.query('UPDATE mainbanner SET status = "expire" WHERE bannerid = ?', [result[0].bannerid], function (updateError) {
                    if (updateError) {
                        console.error("Database Error:", updateError);
                        return res.status(500).json({ message: 'Database Error, please contact the backend team...', status: false });
                    }
                    
                    // Insert new banner data
                    insertNewBanner();
                });
            } else {
                // No active banner, just insert the new one
                insertNewBanner();
            }
        });

        function insertNewBanner() {
            pool.query(
                'INSERT INTO mainbanner (status, filenames) VALUES (?, ?)',
                [status, bannerImage],
                function (error, result) {
                    if (error) {
                        console.error("Database Error:", error);
                        return res.status(500).json({ message: 'Database Error, please contact the backend team...', status: false });
                    }
                    res.status(200).json({ message: 'Banner saved successfully...', status: true });
                }
            );
        }
    } catch (e) {
        console.error("Server Error:", e);
        res.status(500).json({ message: 'Severe error on server, please contact the backend team...', status: false });
    }
});

// Route to display all banners
router.get('/display_all_banner', function (req, res, next) {
    try {
        pool.query(
            'SELECT * FROM mainbanner',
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

// Route to delete a banner
router.post('/delete_banner', function (req, res, next) {
    try {
        pool.query(
            'DELETE FROM mainbanner WHERE bannerid=?',
            [req.body.bannerid],
            function (error, result) {
                if (error) {
                    console.error("Database Error:", error);
                    return res.status(500).json({ message: 'Database Error, please contact the backend team...', status: false });
                }
                res.status(200).json({ message: 'Banner deleted successfully...', status: true });
            }
        );
    } catch (e) {
        console.error("Server Error:", e);
        res.status(500).json({ message: 'Severe error on server, please contact the backend team...', status: false });
    }
});

module.exports = router;
