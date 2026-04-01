const yup=require('yup');

// create function to validate employe(controle de saisie req.body) with yup

async function validateEmploye(req, res,next) {
    try {
        
        const schema =yup.object().shape({
        
        rank:yup.string().matches(/^[1-3]$/).required(),//matches(/^[0-9]{8}$/)
       
        });
        await schema.validate(req.body);
        next();

    } catch (error) {
        res.send(error)
    }
    

} 

module.exports={validateEmploye}