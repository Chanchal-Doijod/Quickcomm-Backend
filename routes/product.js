var express = require('express');
var router = express.Router();
var upload = require('./multer');
var pool = require('./pool');

// Route to submit a new product
router.post('/product_submit', upload.single('picture'), function (req, res, next) {
    try {
        pool.query(
            "INSERT INTO product (categoryid, subcategoryid, brandid, productname, productdescription, picture, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
            [req.body.categoryid, req.body.subcategoryid, req.body.brandid, req.body.productname, req.body.productdescription, req.file.filename, req.body.created_at, req.body.updated_at],
            function (error, result) {
                if (error) {
                    console.log(error);
                    res.status(500).json({ message: 'Database Error. Contact the backend team', status: false });
                } else {
                    res.status(200).json({ message: 'Product Submitted Successfully', status: true });
                }
            }
        );
    } catch (e) {
        console.log(e);
        res.status(500).json({ message: 'Severe Error On Server', status: false });
    }
});

// Route to display all products
router.get('/display_all_product', (req, res) => {
    pool.query(
        `SELECT P.*, 
                (SELECT categoryname FROM category C WHERE C.categoryid = P.categoryid) AS categoryname, 
                (SELECT subcategoryname FROM subcategory S WHERE S.subcategoryid = P.subcategoryid) AS subcategoryname, 
                (SELECT brandname FROM brand B WHERE B.brandid = P.brandid) AS brandname 
         FROM product P`,
        (error, result) => {
            if (error) {
                console.error('Database Error:', error);
                return res.status(500).json({ status: false, message: 'Failed to fetch products' });
            }
            res.status(200).json({ status: true, data: result });
        }
    );
});

// Route to edit product data
router.post('/edit_product_data', function (req, res, next) {
    try {
        pool.query(
            "UPDATE product SET categoryid = ?, subcategoryid = ?, brandid = ?, productname = ?, productdescription = ? WHERE productid = ?",
            [req.body.categoryid, req.body.subcategoryid, req.body.brandid, req.body.productname, req.body.productdescription, req.body.productid],
            function (error, result) {
                if (error) {
                    console.log(error);
                    res.status(500).json({ message: 'Database Error. Please contact the backend team...', status: false });
                } else {
                    res.status(200).json({ message: 'Product Updated Successfully', status: true });
                }
            }
        );
    } catch (e) {
        console.log(e);
        res.status(500).json({ message: 'Severe error on server. Please contact the backend team', status: false });
    }
});

// Route to edit product icon
router.post('/edit_product_icon', upload.single('picture'), function (req, res, next) {
    try {
        pool.query(
            "UPDATE product SET picture = ? WHERE productid = ?",
            [req.file.filename, req.body.productid],
            function (error, result) {
                if (error) {
                    console.log(error);
                    res.status(500).json({ message: 'Database Error. Please contact the backend team...', status: false });
                } else {
                    res.status(200).json({ message: 'Picture Changed Successfully', status: true });
                }
            }
        );
    } catch (e) {
        console.log(e);
        res.status(500).json({ message: 'Severe error on server. Please contact the backend team', status: false });
    }
});

// Route to delete a product
router.post('/delete_product', function (req, res, next) {
    try {
        pool.query(
            "DELETE FROM product WHERE productid = ?",
            [req.body.productid],
            function (error, result) {
                if (error) {
                    console.log(error);
                    res.status(500).json({ message: 'Database Error. Please contact the backend team...', status: false });
                } else {
                    res.status(200).json({ message: 'Product Deleted Successfully', status: true });
                }
            }
        );
    } catch (e) {
        console.log(e);
        res.status(500).json({ message: 'Severe error on server. Please contact the backend team', status: false });
    }
});

// Route to get all products by brand ID
router.get('/get_all_products_by_brandid', function(req, res, next) {
    try {
        pool.query(
            `SELECT P.*, 
                    (SELECT categoryname FROM category C WHERE C.categoryid = P.categoryid) AS categoryname, 
                    (SELECT subcategoryname FROM subcategory S WHERE S.subcategoryid = P.subcategoryid) AS subcategoryname, 
                    (SELECT brandname FROM brand B WHERE B.brandid = P.brandid) AS brandname 
             FROM product P 
             WHERE P.brandid = ?`,
            [req.query.brandid],
            function(error, result) {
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

module.exports = router;
