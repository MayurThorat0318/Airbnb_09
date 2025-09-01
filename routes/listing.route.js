import express from "express";

const listingRouter = express.Router();

// Example test route
listingRouter.get("/", (req, res) => {
  res.json({ message: "Listing route working!" });
});

export default listingRouter;
