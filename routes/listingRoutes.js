import express from "express";
import { handleGetAll, handleGetOne } from "../controllers/listingController.js";

const router = express.Router();

router.get("/", handleGetAll);
router.get("/:id", handleGetOne);

export default router;