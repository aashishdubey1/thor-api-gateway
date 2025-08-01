import {createLogger,transports,format} from 'winston'  
import serverConfig from '../config/server-config'
import path from 'path'

const logDir = path.resolve(__dirname,'../../logs')
const isDev = serverConfig.NODE_ENV === 'development'


const logger = createLogger({
    level:isDev ? 'debug' : 'info',
    format:format.combine(
        format.timestamp(),
        format.errors({stack:true}),
        format.splat(),
        format.json()
    ),
    defaultMeta:{service:"api-gateway"},
    transports:[
      new transports.Console({
            format:isDev ? format.combine(format.colorize(),format.simple()):format.json()
        }),
      new transports.File({filename:path.join(logDir,'error.log'),level:"error"}),
      new transports.File({filename:path.join(logDir,'combined.log')})
    ]
})

export default logger;