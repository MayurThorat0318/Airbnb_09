import express from "express";

const userRouter = express.Router();

// Example test route
userRouter.get("/profile", (req, res) => {
  res.json({ message: "User profile working!" });
});

export default userRouter;
