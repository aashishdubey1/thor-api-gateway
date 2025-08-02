import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import serverConfig from './config/server-config';
import generalLimiter from './middlewares/rate-limiter';
import logger from './utils/logger';
import { errorHandler } from './middlewares/error-handler';
import v1Router from './routes/v1Routes'


const app = express();

app.use(express.json());
app.use(helmet());
app.use(cors());

app.use(generalLimiter)

app.use((req,res,next)=>{
    logger.info(`Recieved ${req.method} request to ${req.url}`)
    next()
})

app.use('/v1',v1Router)

app.get('/',(req,res)=>{
    res.send("Ok")
})

app.use(errorHandler)

app.listen(serverConfig.PORT,()=>{
    logger.info(`Api gateway is running on port ${serverConfig.PORT}`)
    logger.info(`Identity Service is running on ${serverConfig.IDENTITY_SERVICE_URL}`)  
    console.log("Server config:", serverConfig);

})
