const Employe = require("../models/Employe");

// create function add employe

async function add(req, res) {
  try {
    const employe = new Employe(req.body);
    await employe.save();

    res.send("good added!!!!");
  } catch (err) {
    res.send(err);
  }
}
// create function show all employes

async function showEmploye(req, res) {
  try {
    const employe = await Employe.find();

    res.json(employe);
  } catch (err) {
    res.send(err);
  }
}

// create function show employe by id

async function showEmployebyid(req, res) {
  try {
    const employe = await Employe.findById(req.params.id);

    res.json(employe);
  } catch (err) {
    res.send(err);
  }
}

// create function delete employe by id

async function deleteEmploye(req, res) {
  try {
    await Employe.findByIdAndDelete(req.params.id);

    res.send("employe deleted");
  } catch (err) {
    res.send(err);
  }
}

// create function update employe by id

async function updateEmploye(req, res) {
  try {
    const employe = await Employe.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(employe);
  } catch (err) {
    res.send(err);
  }
}

// create function search employe by name

async function searchbyname(req, res) {
  try {
    const employe = await Employe.find({ name:req.params.fullname});

    res.json(employe);
  } catch (err) {
    res.send(err);
  }
}


// create function increase salary by percentage

async function increasesalary(req, res) {
  const {percentage}=req.body
  try {
    let nouvSalaire=0

    const employe = await Employe.findById(req.params.id)
    nouvSalaire=employe.salary+(employe.salary*percentage/100)
    console.log("le nouv salaire:",nouvSalaire)
    await Employe.findByIdAndUpdate(employe.id,{salary:nouvSalaire},{new:true})
    res.send({val:nouvSalaire})
  } catch (error) {
    console.log(error)
  }
}

// create function show employe with salary above average

async function aboveAverage(req, res) {
  
  try {
    let somme=0
    let moyenne=0
    let max=null

    const employes = await Employe.find()
     for (let e of employes){
      somme= somme+e.salary
     }
     moyenne=somme/employes.length;

      for (let e of employes){
      if(e.salary>moyenne){
       max=e
      }
     }
    res.send({employe:max})
  } catch (error) {
    console.log(error)
  }
}

// create function count employe with salary above 4000(nbr emloyes with salary >4000)

async function getsalarysup(){
  try {

       const employees = await Employe.countDocuments({
        salary: {$gt:4000}
    })

    return employees
      
  } catch (error){
    console.log(error)
    return 0
  }
  
}
// exportation des fonctions

module.exports = {
  add,
  showEmploye,
  showEmployebyid,
  deleteEmploye,
  updateEmploye,
  searchbyname,
  increasesalary,
  aboveAverage,
  getsalarysup

};
