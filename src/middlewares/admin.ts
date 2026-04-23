export function adminMiddleware(req, res, next) {
  if (req.role !== 'admin') {
    return res.status(403).json({ message: 'Acesso negado' })
  }
  next()
}