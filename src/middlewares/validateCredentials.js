export const validateCredentials = (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email y password son requeridos' });
    }

    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ error: 'Email y password deben ser strings' });
    }

    if (email.trim() === '' || password.trim() === '') {
      return res.status(400).json({ error: 'Email y password no pueden estar vacíos' });
    }

    next();
  } catch (error) {
    res.status(400).json({ error: 'Error validando credenciales', details: error.message });
  }
};
