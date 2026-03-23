// this middleware is to verifiy the user JWT 

import jwt from "jsonwebtoken"
import User from "../models/User.js"

const protect = async (req, res, next) => {
   let token 

   // check if token exists
   if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      try {
         // extract token
         token = req.headers.authorization.split(" ")[1]

         // verify token
         const decoded = jwt.verify(token, process.env.JWT_SECRET)

         // Get user from DB (without password)
         req.user = await User.findById(decoded.userId).select("-password")

         next()
         
      } catch (error) {
         res.status(401).json({ message: "Not authorized, token failed" })
      }
   } else {
      res.status(401).json({ message: "No token, not authorized" })
   }
}

export default protect;