const jwt=require('jsonwebtoken');
const secretKey="948yebvyewndnefb9"
class JwtProvider{
    constructor(secretKey){
        this.secretKey=secretKey;
    }
    creatJwt(payload){
        return jwt.sign(payload,this.secretKey,{expiresIn:'1h'});
    }
    getEmailFromJwt(token){
        try{
            const decodedToken=jwt.verify(token,this.secretKey);
            return decodedToken.email;
        }catch(error){
            throw new Error('Invalid token');
        }   
    }
    verifyJwt(token){
        try{
            jwt.verify(token,this.secretKey);
            return true;
        }catch(error){
            return false;
        }
    }
}

module.exports=new JwtProvider(secretKey);