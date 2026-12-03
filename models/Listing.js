import { listings } from "../db.js";

export function getAllListings() {
    return listings;
}

export function getListingById(id) {
    return listings.find(listing => listing.id === id);
}
