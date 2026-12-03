import { getAllListings, getListingById } from "../models/Listing.js";

export function handleGetAll(req, res) {
    res.json(getAllListings());
}

export function handleGetOne(req, res) {
    const listing = getListingById(Number(req.params.id));

    if (!listing) {
        return res.status(404).json({ error: "Listing not found" });
    }

    res.json(listing);
}