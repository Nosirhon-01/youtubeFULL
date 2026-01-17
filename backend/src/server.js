import express from "express";
import { config } from "dotenv";
import fileUpload from "express-fileupload"
import indexRoute from "./routes/index.route.js"
import fs from "fs"
import {join} from "path"

config()

const app=express()
app.use(express.json())
app.use(fileUpload())
app.use("/api",indexRoute)

app.use((error,req,res,next) => {
    if(error.status<500){
        return res.status(error.status).json({
            status:error.status,
            message:error.message,
            name:error.name
        })
    }
    else{
        let errorText=`\n[${new Date()}]--${req.method}--${req.url}--${error.message}`
        fs.appendFile(join(process.cwd(),'src','logs','logger.txt'),errorText)

        return res.status(error.status).json({
            status:error.status,
            message:error.message,
            name:error.name
        })
    }
    process.exit()
})

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`)
})  
