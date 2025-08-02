import { ProxyOptions } from 'express-http-proxy';

const proxyOptions :ProxyOptions = {
    proxyReqPathResolver:(req)=>{
        return req.originalUrl.replace(/^\/v1/,'/api')
    },
    proxyErrorHandler:(err,res,next)=>{
        next(err)
    }
}

export default proxyOptions