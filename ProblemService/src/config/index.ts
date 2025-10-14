import dotenv from 'dotenv';

type serverconfig = {
    PORT:number;
    DB_URL:string;
}


function loadEnv(){ 
    dotenv.config();
}

loadEnv();
 const serverConfig:serverconfig = {
    PORT: Number(process.env.PORT) || 3001,
    DB_URL: process.env.DB_URL || "enter you db url"
}

export default serverConfig;


