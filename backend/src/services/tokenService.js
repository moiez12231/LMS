//import jsonwebtoken
const jwt = require('jsonwebtoken');


//generate tokens for authenticat users
const generateToken =(user) =>{
    const payLoad={
        id: user._id,
        email : user.email,
        role : user.role
    }
    
    //create token using secret token from env

    const token = jwt.sign(  //token bana raha he
        payLoad,//data jo store krna he token mein
        process.env.JWT_SECRET, //secret key  in env
        {expiresIn : process.env.JWT_EXPIRES_IN} //token kab expire hoga env se
    )
    return token;
};


//verify if token is valid
//return decoded data if token is valid

const verifyToken =(token) =>{
    console.log('JWT_SECRET exists?', !!process.env.JWT_SECRET);
    try{
        const decoded= jwt.verify(token,process.env.JWT_SECRET);
        return decoded;
    }
    catch(error){
        return null;//token sahe naiii he
    }
}
module.exports ={generateToken, verifyToken};