import mongoose from "mongoose";
const listingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  pricePerNight: { type: Number, required: true }
});
const Listing = mongoose.model("Listing", listingSchema);
export async function getAllListings() { return Listing.find(); }
export async function getListingById(id) { return mongoose.isValidObjectId(id) ? Listing.findById(id) : null; }
export async function addListing(data) { return Listing.create(data); }
export async function updateListing(id, data) { return mongoose.isValidObjectId(id) ? Listing.findByIdAndUpdate(id, data, { returnDocument: "after", runValidators: true }) : null; }
export async function removeListing(id) { return mongoose.isValidObjectId(id) ? Listing.findByIdAndDelete(id) : null; }
