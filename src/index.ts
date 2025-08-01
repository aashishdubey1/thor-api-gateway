import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

const app = express();

app.use(express.json);
app.use(helmet());
app.use(cors);

app.listen(3000,()=>{
    console.log("Server is running")
})
