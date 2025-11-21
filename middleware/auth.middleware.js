export function auth(req, res, next){
    const token=req.headers['authorization'].replace('Bearer ', '')
    if(token==="123"){
         next();
    }else{
        res.status(401).send({
           message:"token no autorizado" 
        })
    }
    // console.log("auth")
   
  
}