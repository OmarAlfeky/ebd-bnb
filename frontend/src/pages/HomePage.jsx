import ListingCard from "../components/ListingCard.jsx";

export default function HomePage({ listings, onDelete }) {
  return (
    <div className="listings">
      {listings.map(listing => (
        <ListingCard key={listing._id} listing={listing} onDelete={onDelete} />
      ))}
    </div>
  );
}
