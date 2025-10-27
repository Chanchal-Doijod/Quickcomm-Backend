var express = require('express');
var router = express.Router();
var pool=require('./pool');

router.post('/user_display_all_category', function(req, res, next) {
    try {
        if(req.body.status=='all') 
            q="select * from category"
        else if(req.body.status=='limit')
            q = "select * from category limit 7";

       
        pool.query(q, function(error, result) {
            if (error) {
                console.log(error)
                res.status(500).json({message: 'Database Error, please contact the backend team...', status: false});
            } else {
                res.status(200).json({message: 'Success...', data:result, status: true});
            }
        });
    } catch(e) {
        res.status(200).json({message: 'Severe error on server, please contact the backend team...', status: false});
    }
});
router.post('/user_get_all_subcategory_by_categoryid', function(req, res, next) {
    try {
        pool.query(
            `SELECT SC.*, (SELECT C.categoryname FROM category C WHERE C.categoryid = SC.categoryid) AS categoryname 
             FROM subcategory SC WHERE SC.categoryid=?`, [req.body.categoryid],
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

router.get('/show_all_banner', function(req, res, next) {
    try {
      
       
        pool.query("select * from mainbanner where status='show'", function(error, result) {
            if (error) {
                console.log(error)
                res.status(500).json({message: 'Database Error, please contact the backend team...', status: false});
            } else {
                res.status(200).json({message: 'Success...', data:result, status: true});
            }
        });
    } catch(e) {
        res.status(200).json({message: 'Severe error on server, please contact the backend team...', status: false});
    }
});


router.get('/show_all_bankoffer', function(req, res, next) {
    try {
      
       
        pool.query("select * from bankandotheroffers where status='show'", function(error, result) {
            if (error) {
                console.log(error)
                res.status(500).json({message: 'Database Error, please contact the backend team...', status: false});
            } else {
                res.status(200).json({message: 'Success...', data:result, status: true});
            }
        });
    } catch(e) {
        res.status(200).json({message: 'Severe error on server, please contact the backend team...', status: false});
    }
});

router.get('/all_adoffers', function (req, res, next) {
    try {
     
        pool.query("select * from adoffers", function(error, result) {
            if (error) {
                console.log(error)
                res.status(500).json({message: 'Database Error, please contact the backend team...', status: false});
            } else {
                res.status(200).json({message: 'Success...', data:result, status: true});
            }
        });
    } catch(e) {
        res.status(200).json({message: 'Severe error on server, please contact the backend team...', status: false});
    }

})

router.post('/display_product_detail_by_status', function (req, res, next) { 
    try {
        const productStatus = req.body.productstatus; // Extract productstatus from the request body

        // SQL query with a WHERE clause for productstatus
        pool.query(
            "SELECT *, " +
            "(SELECT categoryname FROM category C WHERE C.categoryid = D.categoryid) AS categoryname, " +
            "(SELECT subcategoryname FROM subcategory S WHERE S.subcategoryid = D.subcategoryid) AS subcategoryname, " +
            "(SELECT brandname FROM brand B WHERE B.brandid = D.brandid) AS brandname, " +
            "(SELECT productname FROM product P WHERE P.productid = D.productid) AS productname " +
            "FROM productdetail D " +
            "WHERE D.productstatus = ?",
            [productStatus], // Parameterized query to prevent SQL injection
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

// Route to get all subcategories
router.get('/user_display_all_subcategory', function(req, res, next) {
    try {
        const q = "SELECT * FROM subcategory";

        pool.query(q, function(error, result) {
            if (error) {
                console.log(error);
                res.status(500).json({ message: 'Database Error, please contact the backend team...', status: false });
            } else {
                res.status(200).json({ message: 'Success...', data: result, status: true });
            }
        });
    } catch (e) {
        res.status(500).json({ message: 'Severe error on server, please contact the backend team...', status: false });
    }
});

// Route to get all brands by subcategory ID
router.post('/user_get_all_brand_by_subcategoryid', function(req, res, next) {
    try {
        pool.query(
            `select B.* ,(select C.categoryname from category C where C.categoryid=B.categoryid) as categoryname,
(select SC.subcategoryname from subcategory SC where SC.subcategoryid=B.subcategoryid) as subcategoryname
 from brand B where B.subcategoryid=?`, [req.body.subcategoryid],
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
router.post('/user_display_product_details_by_subcategory', function (req, res, next) {

    try {

        pool.query('select PD.*,(select C.categoryname from category C where C.categoryid=PD.categoryid) as categoryname ,(select SC.subcategoryname from subcategory SC where SC.subcategoryid=PD.subcategoryid) as subcategoryname,(select B.brandname from brand B where B.brandid=PD.brandid) as brandname,(select P.productname from product P where P.productid=PD.productid) as productname from productdetail PD where PD.subcategoryid=?',[req.body.subcategoryid], function (error, result) {

            if (error) {

                res.status(200).json({ message: 'Database Error Pls contact with backend team...', status: false })
            }
            else {
                res.status(200).json({ message: ' Success', data: result, status: true })

            }
        })
    }
    catch (e) {
        res.status(200).json({ message: 'Severe Error on Server Pls contact with backend team...', status: false })
    }

});
router.post('/user_display_product_details_by_id', function(req, res, next) {
    try {
      console.log("xxxx", req.body);
      pool.query(`
        SELECT P.*, 
          (SELECT C.categoryname FROM category C WHERE C.categoryid = P.categoryid) AS categoryname,
          (SELECT SC.subcategoryname FROM subcategory SC WHERE SC.subcategoryid = P.subcategoryid) AS subcategoryname,
          (SELECT B.brandname FROM brand B WHERE B.brandid = P.brandid) AS brandname,
          (SELECT Pr.productname FROM product Pr WHERE Pr.productid = P.productid) AS productname
        FROM productdetail P
        WHERE P.productid = ?
      `, [req.body.productid], function(error, result) {
        if (error) {
          console.log(error);
          res.status(200).json({ message: 'Database Error. Please contact the backend team...', status: false });
        } else {
          res.status(200).json({ message: 'Success', data: result, status: true });
        }
      });
  
    } catch (e) {
      res.status(200).json({ message: 'Severe error on server. Please contact the backend team', status: false });
    }
  });
  
  router.post('/user_display_product_pictures', function(req, res, next) {
    try {
      console.log("xxxx", req.body);
      pool.query("SELECT * FROM productpictures WHERE productdetailid = ?", [req.body.productdetailid], function(error, result) {
        if (error) {
          console.log(error);
          res.status(200).json({ message: 'Database Error. Please contact the backend team...', status: false });
        } else {
          console.log("Result:", result);
          res.status(200).json({ message: 'Success', data: result, status: true });
        }
      });
  
    } catch (e) {
      console.log("Error:", e);
      res.status(200).json({ message: 'Severe error on server. Please contact the backend team', status: false });
    }
  });
  

router.post('/check_user_mobileno', function(req, res, next) {
    try{
      
      
      pool.query("select * from usersdata where mobileno=?",[req.body.mobileno],function(error,result){
       if(error)
       { console.log(error)
          res.status(200).json({message:'Database Error Pls contact with backend team...',status:false})
       }
       else
       {  if(result.length==1)
          {
          res.status(200).json({message:'mobile no exist',data:result[0],status:true})
          }
          else
          {
            res.status(200).json({message:'mobile no not exist',data:[],status:false})
          }  
        
        }
  
      })
  
    }
    catch(e)
    {
       console.log("Error:",e)
      res.status(200).json({message:'Severe error on server pls contact with backend team',status:false})
    }
  });
  
  router.post('/submit_user_data', function(req, res, next) {
    try{
      
      
      pool.query("insert into usersdata(firstname, lastname, gender, emailaddress, dob, mobileno) values(?,?,?,?,?,?)",[req.body.firstname, req.body.lastname, req.body.gender, req.body.emailaddress, req.body.dob, req.body.mobileno],function(error,result){
       if(error)
       { console.log(error)
          res.status(200).json({message:'Database Error Pls contact with backend team...',status:false})
       }
       else
       { console.log(result) 
        res.status(200).json({message:'Successfully Registered',status:true,userid:result.insertId})
         
         
        }
  
      })
  
    }
    catch(e)
    {
       console.log("Error:",e)
      res.status(200).json({message:'Severe error on server pls contact with backend team',status:false})
    }
  });

  router.post('/check_user_address', function(req, res, next) {
    try{
      
      
      pool.query("select * from useraddress where userid=?",[req.body.userid],function(error,result){
       if(error)
       { console.log(error)
          res.status(200).json({message:'Database Error Pls contact with backend team...',status:false})
       }
       else
       {  if(result.length>=1)
          {
          res.status(200).json({message:'Address found',data:result,status:true})
          }
          else
          {
            res.status(200).json({message:'Address Not Found',data:[],status:false})
          }  
        
        }
  
      })
  
    }
    catch(e)
    {
       console.log("Error:",e)
      res.status(200).json({message:'Severe error on server pls contact with backend team',status:false})
    }
  });
  
  
  router.post('/submit_user_address', function(req, res, next) {
    try {
        // Ensure that all required fields are present in req.body
        const { userid, pincode, houseno, floorno, towerno, building, address, landmark, city, state } = req.body;

        // Check if required fields are missing
        if (!userid || !pincode || !houseno || !floorno || !towerno || !building || !address || !landmark || !city || !state) {
            return res.status(400).json({
                message: 'Missing required fields.',
                status: false
            });
        }

        // Query to insert data into useraddress table
        pool.query(
            "INSERT INTO useraddress(userid, pincode, houseno, floorno, towerno, building, address, landmark, city, state) VALUES(?,?,?,?,?,?,?,?,?,?)", 
            [
                userid, 
                pincode, 
                houseno, 
                floorno, 
                towerno, 
                building, 
                address, 
                landmark, 
                city, 
                state
            ], 
            function(error, result) {
                if (error) {
                    console.log("Database Error:", error);
                    return res.status(500).json({
                        message: 'Database error. Please contact the backend team.',
                        status: false
                    });
                } else {
                    console.log("Insert Result:", result);
                    return res.status(200).json({
                        message: 'Address successfully registered.',
                        status: true,
                        addressid: result.insertId // Returns the auto-generated addressid
                    });
                }
            }
        );
    } catch (e) {
        console.log("Error:", e);
        return res.status(500).json({
            message: 'Severe server error. Please contact the backend team.',
            status: false
        });
    }
});

module.exports = router;
