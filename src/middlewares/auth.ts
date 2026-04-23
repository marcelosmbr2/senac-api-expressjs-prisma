import jwt from "jsonwebtoken";
//import type { Request, Response } from "express";

export function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token não fornecido' })
  }

  const token = authHeader.split(' ')[1]

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.userId = decoded.id // disponível nas rotas seguintes
    req.role = decoded.role // disponível nas rotas seguintes
    next()
  } catch {
    return res.status(401).json({ message: 'Token inválido ou expirado' })
  }
}