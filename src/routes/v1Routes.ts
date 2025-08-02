import express, { Request, Response, NextFunction } from 'express';
import proxy from 'express-http-proxy';
import serverConfig from '../config/server-config';
import proxyOptions from '../config/proxy-options';
import logger from '../utils/logger'; // assuming you have a logger setup

const router = express.Router();

router.use(
  '/auth',
  proxy(serverConfig.IDENTITY_SERVICE_URL!, {
    ...proxyOptions,

    proxyReqOptDecorator: (proxyReqOpts, srcReq: Request) => {
      proxyReqOpts.headers = {
        ...proxyReqOpts.headers,
        'Content-Type': 'application/json',
      };
      return proxyReqOpts;
    },

    userResDecorator: (
      proxyRes,
      proxyResData: Buffer,
      userReq: Request,
      userRes: Response
    ) => {
      logger.info(`Response received from identity service: ${proxyRes.statusCode}`);
      return proxyResData;
    },
  })
);

export default router;
