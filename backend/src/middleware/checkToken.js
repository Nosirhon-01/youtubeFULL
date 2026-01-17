import { UnauthorizedError } from "../utils/error"
import JWT from "jsonwebtoken"
export default (req,res,next) => {
    try{
        const { token } = req.headers;

        if(!token){
            throw new UnauthorizedError(401,"Dont send without token ");
          }

        const data = JWT.verify(token, process.env.JWT_SECRET);
        console.log(data);        
        }catch(error){
            if(error.name = "TokenExpiredError"){
                error.status = 400
                next(error)
            }            
        }

    
}