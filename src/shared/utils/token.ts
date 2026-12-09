import jwt, { type SignOptions } from 'jsonwebtoken';

import {
    JWT_EXPIRED,
    JWT_ISSUER,
    JWT_REFRESH_EXPIRED,
    JWT_REFRESH_SECRET,
    JWT_SECRET,
} from '@/config';

export function generateToken(payload: string | Buffer | object): string {
    return jwt.sign(
        payload,
        JWT_SECRET as jwt.Secret,
        {
            algorithm: 'HS512',
            issuer: JWT_ISSUER,
            expiresIn: JWT_EXPIRED,
        } as jwt.SignOptions,
    );
}

export function generateRefreshToken(payload: string | Buffer | object): string {
    return jwt.sign(
        payload,
        JWT_REFRESH_SECRET as string,{
            algorithm: 'HS512',
            issuer: JWT_ISSUER,
            expiresIn: JWT_REFRESH_EXPIRED,
        } as SignOptions,
    );
}

export function verifyToken(token: string): Omit<ReturnType<typeof jwt.verify>, 'void'> {
    return jwt.verify(token, JWT_SECRET as jwt.Secret, {
        algorithms: ['HS512'],
        issuer: JWT_ISSUER,
    });
}

export function verifyRefreshToken(token: string): Omit<ReturnType<typeof jwt.verify>, 'void'> {
    return jwt.verify(token, JWT_REFRESH_SECRET as string, {
        algorithms: ['HS512'],
        issuer: JWT_ISSUER,
    });
}