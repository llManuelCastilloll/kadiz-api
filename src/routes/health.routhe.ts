import { Router } from "express";

const router = Router();

router.get('/', (_request, response) => {
    response.json({ 
        message: 'OK',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        environment: process.env['NODE_ENV'],
        version: '1.0.0'
    });
});

export default router;