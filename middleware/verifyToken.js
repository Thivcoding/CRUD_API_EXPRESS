import jwt from "jsonwebtoken";

const SECRET_KEY = "MY_SECRET_KEY";

export const verifyToken = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header)
    return res.status(403).json({ error: "No token provided" });

  const token = header.split(" ")[1];

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err)
      return res.status(401).json({ error: "Invalid token" });

    req.user = decoded;
    next();
  });
};
