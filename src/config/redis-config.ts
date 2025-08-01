import Redis from "ioredis";
import serverConfig from "./server-config";
import logger from "../utils/logger";

const redis = new Redis({
    host:serverConfig.REDIS_HOST,
    port:parseInt(serverConfig.PORT!),
    password:serverConfig.REDIS_PASSWORD!
})

redis.on('ready',()=>{
    logger.info("Redis is ready")
})

redis.on('connect',()=>{
    logger.info("Redis Connected")
})

redis.on("error",(err)=>{
    logger.error("Error Connecting Redis",err)
})

export default redis