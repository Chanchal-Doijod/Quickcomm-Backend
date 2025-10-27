var express = require('express');
var router = express.Router();
var upload = require('./multer');
var pool = require('./pool');
router.post('/get_all_product_by_brandid', function (req, res, next) {
    console.log('Request body:', req.body);

    const brandid = req.body.brandid;

    if (!brandid) {
        return res.status(400).json({ message: 'Brand ID is required.', status: false });
    }

    try {
        pool.query("SELECT * FROM product WHERE brandid = ?", [brandid], function (error, result) {
            if (error) {
                console.log('Database error:', error);
                return res.status(500).json({ message: 'Database Error. Please contact the backend team.', status: false });
            }

            console.log('Query result:', result); // Log the query result

            if (result.length === 0) {
                return res.status(404).json({ message: 'No products found for this brand.', status: false });
            }

            res.status(200).json({ data: result, message: 'Products fetched successfully', status: true });
        });
    } catch (e) {
        console.log('Server error:', e);
        res.status(500).json({ message: 'Severe error on server. Please contact the backend team.', status: false });
    }
});



// Route to submit product details
router.post('/productdetail_submit', upload.single('picture'), function (req, res, next) {
    try {
        pool.query(
            "insert into productdetail (categoryid, subcategoryid, brandid, productid, productdetailname, weight, weighttype, packagingtype, noofqty, stock, price, offerprice, offertype, productstatus, productdetaildescription, picture, created_at, updated_at, user_admin) values (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
            [
                req.body.categoryid, req.body.subcategoryid, req.body.brandid, req.body.productid,
                req.body.productdetailname, req.body.weight, req.body.weighttype, req.body.packagingtype,
                req.body.noofqty, req.body.stock, req.body.price, req.body.offerprice, req.body.offertype,
                req.body.productstatus, req.body.productdetaildescription, req.file.filename, 
                req.body.created_at, req.body.updated_at, req.body.user_admin
            ],
            function (error, result) {
                if (error) {
                    console.log(error);
                    res.status(500).json({ message: 'Database Error. Please contact the backend team.', status: false });
                } else {
                    res.status(200).json({ message: 'Product Details Submitted Successfully', status: true });
                }
            }
        );
    } catch (e) {
        console.log(e);
        res.status(500).json({ message: 'Severe error on server. Please contact the backend team.', status: false });
    }
});

// Route to display product details
router.get('/display_product_detail', function (req, res, next) {
    try {
        pool.query(
            "SELECT * , " +
            "(SELECT categoryname FROM category C WHERE C.categoryid=D.categoryid) AS categoryname, " +
            "(SELECT subcategoryname FROM subcategory S WHERE S.subcategoryid=D.subcategoryid) AS subcategoryname, " +
            "(SELECT brandname FROM brand B WHERE B.brandid=D.brandid) AS brandname, " +
            "(SELECT productname FROM product P WHERE P.productid=D.productid) AS productname " +
            "FROM productdetail D",
            function (error, result) {
                if (error) {
                    console.log(error);
                    res.status(500).json({ message: 'Database Error. Please contact the backend team.', status: false });
                } else {
                    res.status(200).json({ message: 'Success', data: result, status: true });
                }
            }
        );
    } catch (e) {
        console.log(e);
        res.status(500).json({ message: 'Severe error on server. Please contact the backend team.', status: false });
    }
});
// Route to edit product detail picture
router.post('/edit_productdetail_icon', upload.single('picture'), function (req, res, next) {
    try {
        pool.query(
            "update productdetail set picture=?, updated_at=? where productdetailid=?",
            [req.file.filename, req.body.updated_at, req.body.productdetailid],
            function (error, result) {
                if (error) {
                    console.log(error);
                    res.status(500).json({ message: 'Database Error. Please contact the backend team.', status: false });
                } else {
                    res.status(200).json({ message: 'Icon changed successfully', status: true });
                }
            }
        );
    } catch (e) {
        console.log(e);
        res.status(500).json({ message: 'Severe error on server. Please contact the backend team.', status: false });
    }
});

// Route to edit product detail data
router.post('/edit_productdetail_data', function (req, res, next) {
    try {
        pool.query(
            "update productdetail set categoryid=?, subcategoryid=?, brandid=?, productid=?, productdetailname=?, weight=?, weighttype=?, packagingtype=?, noofqty=?, stock=?, price=?, offerprice=?, offertype=?, productstatus=?, productdetaildescription=?, updated_at=?, user_admin=? where productdetailid=?",
            [
                req.body.categoryid, req.body.subcategoryid, req.body.brandid, req.body.productid,
                req.body.productdetailname, req.body.weight, req.body.weighttype, req.body.packagingtype,
                req.body.noofqty, req.body.stock, req.body.price, req.body.offerprice, req.body.offertype,
                req.body.productstatus, req.body.productdetaildescription, req.body.updated_at, req.body.user_admin,
                req.body.productdetailid
            ],
            function (error, result) {
                if (error) {
                    console.log(error);
                    res.status(500).json({ message: 'Database Error. Please contact the backend team.', status: false });
                } else {
                    res.status(200).json({ message: 'Product Details Updated Successfully', status: true });
                }
            }
        );
    } catch (e) {
        console.log(e);
        res.status(500).json({ message: 'Severe error on server. Please contact the backend team.', status: false });
    }
});

// Route to delete product detail
router.post('/delete_productdetail', function (req, res, next) {
    try {
        pool.query(
            "delete from productdetail where productdetailid=?",
            [req.body.productdetailid],
            function (error, result) {
                if (error) {
                    console.log(error);
                    res.status(500).json({ message: 'Database Error. Please contact the backend team.', status: false });
                } else {
                    res.status(200).json({ message: 'Product Details deleted successfully', status: true });
                }
            }
        );
    } catch (e) {
        console.log(e);
        res.status(500).json({ message: 'Severe error on server. Please contact the backend team.', status: false });
    }
});

module.exports = router;
