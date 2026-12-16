import ListingCard from "../components/ListingCard.jsx";

export default function HomePage({ listings, onDelete }) {
  if (!listings.length) return <p className="page">No listings yet. Add one!</p>;
  return (
    <div className="listings">
      {listings.map(listing => (
        <ListingCard key={listing._id} listing={listing} onDelete={onDelete} />
      ))}
    </div>
  );
}
