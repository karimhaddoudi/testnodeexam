const express = require("express");
const router = express.Router();
const employeController = require("../controller/employeController");
const  validate = require('../middl/validate');
const Employe = require("../models/Employe");



// create route add employe with validation

router.post('/addEmploye',validate.validateEmploye,employeController.add);

router.get("/showEmploye", employeController.showEmploye);

router.get("/showEmployerbyid/:id", employeController.showEmployebyid);
router.get("/searchEmployerbyname/:name", employeController.searchbyname);
router.delete("/deleteemploye/:id", employeController.deleteEmploye);
router.put("/updateEmploye/:id", employeController.updateEmploye);
router.put("/increasesalary/:id", employeController.increasesalary);
router.get("/aboveaverage", employeController.aboveAverage);


//socket test 
router.get("/showtwig",(req ,res)=>{
  res.render('user')
})

module.exports = router;
