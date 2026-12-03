import { listings } from "../db.js";

let nextId = 4;

export function getAllListings() {
    return listings;
}

export function getListingById(id) {
    return listings.find(listing => listing.id === id);
}

export function addListing(data) {
    const listing = {
        id: nextId++,
        title: data.title,
        pricePerNight: data.pricePerNight
    };

    listings.push(listing);
    return listing;
}

export function updateListing(id, data) {
    const listing = getListingById(id);

    if (!listing) return null;

    listing.title = data.title;
    listing.pricePerNight = data.pricePerNight;

    return listing;
}

export function removeListing(id) {
    const index = listings.findIndex(listing => listing.id === id);

    if (index === -1) return null;

    return listings.splice(index, 1)[0];
}