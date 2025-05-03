import * as jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';

export function signToken(payload: object, options?: jwt.SignOptions): string {
  return jwt.sign(payload, JWT_SECRET, options);
}

export function verifyToken(token: string, options?: jwt.VerifyOptions): object | string {
  try {
    return jwt.verify(token, JWT_SECRET, options);
  } catch (error) {
    throw new Error('Invalid token');
  }
}

export function decodeToken(token: string): null | { [key: string]: any } | string {
  return jwt.decode(token);
}
