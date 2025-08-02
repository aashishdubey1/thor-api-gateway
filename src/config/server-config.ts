import {configDotenv} from 'dotenv'

configDotenv();

export default {
    PORT:process.env.PORT,
    NODE_ENV:process.env.NODE_ENV,
    REDIS_HOST:process.env.REDIS_HOST,
    REDIS_PORT:process.env.REDIS_PORT,
    REDIS_PASSWORD:process.env.REDIS_PASSWORD,
    IDENTITY_SERVICE_URL:process.env.IDENTITY_SERVICE_URL
}