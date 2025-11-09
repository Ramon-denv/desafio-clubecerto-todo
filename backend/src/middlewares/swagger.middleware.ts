import { Injectable, NestMiddleware } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class SwaggerAuthMiddleware implements NestMiddleware {
    private readonly login: string;
    private readonly password: string;

    constructor(private readonly configService: ConfigService) {
        this.login = this.configService.get<string>('SWAGGER_LOGIN', 'admin');
        this.password = this.configService.get<string>('SWAGGER_PASS', 'admin123');
    }

    use(req: Request, res: Response, next: NextFunction) {
        const authHeader = req.headers.authorization || '';
        const base64 = authHeader.split(' ')[1] || '';
        const [login, password] = Buffer.from(base64, 'base64').toString().split(':');

        if (login === this.login && password === this.password) {
            return next();
        }

        res.set('WWW-Authenticate', 'Basic realm="401"');
        res.status(401).send('Authentication required.');
    }
}
