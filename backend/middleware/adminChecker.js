export const adminChecker = (req, res, next) => {
    if (req.user && req.user.username === 'admin') {
        next();
    }
    else {
        res.status(403).json({ message: 'Access denied. Admins only.' });
    }
};
//# sourceMappingURL=adminChecker.js.map