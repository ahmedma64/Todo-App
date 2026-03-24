import jwt from "jsonwebtoken";

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (authHeader) {
      let token = authHeader.trim();
      while (/^Bearer\s+/i.test(token)) {
        token = token.replace(/^Bearer\s+/i, "").trim();
      }
      if (!token) {
        return res.sendStatus(401);
      }
 jwt.verify(token, "12345", (err, decoded) => {
        if (err) {
          return res.sendStatus(403);
        }
        req.userId = decoded.id;
        next();
      });
    } else {
      res.sendStatus(401);
    }
};

export default verifyToken;