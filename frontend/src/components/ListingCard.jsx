import { useState } from "react";
export default function ListingCard({ listing }) {
  const [saved, setSaved] = useState(false);
  return <div className="card"><h2>{listing.title}</h2><p>{listing.pricePerNight} per night</p><button onClick={() => setSaved(!saved)}>{saved ? "♥ Saved" : "♡ Save"}</button></div>;
}
