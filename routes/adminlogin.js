var express = require('express');
var router = express.Router();
var upload = require('./multer');  // Adjust path if necessary
var pool = require('./pool');  // Adjust path if necessary

// Route to submit ad offers
router.post('/chk_adminlogin', function (req, res, next) {
    try {
        pool.query(
            "select * from admins where (emailid=? or mobileno=?)  and password=?",[req.body.emailid,req.body.emailid,req.body.password],
            
            function (error, result) {
                if (error) {
                    // Log the detailed error message
                    console.log(error)
                    res.status(200).json({ message: 'Database Error. Please contact the backend team.', status: false });
                } else {
                    if(result.length==1)
                    {
                        res.status(200).json({ message: 'Success', status: true });
                    }
                    else
                    {
                    res.status(200).json({ message: 'Invalid Emailid/Mobile Number/Password', status: false });
                    }
                }
            }
        );
    } catch (e) {
        // Log the server-side error
        console.error('Server error during ad offers submission:', e);
        res.status(500).json({ message: 'Severe error on server. Please contact the backend team.', status: false });
    }
});



module.exports = router;
