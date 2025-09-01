import express from "express";

const bookingRouter = express.Router();

// Example test route
bookingRouter.get("/", (req, res) => {
  res.json({ message: "Booking route working!" });
});

export default bookingRouter;
