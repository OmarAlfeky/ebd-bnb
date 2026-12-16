import { Link, useParams } from "react-router";

export default function ListingPage({ listings }) {
  const { id } = useParams();
  const listing = listings.find(item => item._id === id);
  return (
    <section className="page">
      {listing ? (
        <>
          <h2>{listing.title}</h2>
          <p>{listing.pricePerNight} per night</p>
        </>
      ) : <p>No listing with this id.</p>}
      <Link to="/">Back to all listings</Link>
    </section>
  );
}
