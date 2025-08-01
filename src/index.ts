import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import serverConfig from './config/server-config';
import generalLimiter from './middlewares/rate-limiter';

const app = express();

app.use(express.json);
app.use(helmet());
app.use(cors);

app.use(generalLimiter)

app.listen(serverConfig.PORT,()=>{
    console.log("Server is running on ",serverConfig.PORT)
})
