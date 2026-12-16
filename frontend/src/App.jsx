import { useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import Header from "./components/Header.jsx";
import HomePage from "./pages/HomePage.jsx";
import ListingPage from "./pages/ListingPage.jsx";
import AddListingPage from "./pages/AddListingPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { getListings, createListing, removeListing } from "./api/listings.js";

export default function App() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getListings()
      .then(data => { if (active) setListings(data); })
      .catch(() => { if (active) setError("Can't reach the API."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    document.title = `ebd bn'b (${listings.length} listings)`;
  }, [listings]);

  async function addListing(listing) {
    const saved = await createListing(listing);
    setListings(current => [...current, saved]);
  }

  async function deleteListing(id) {
    try {
      await removeListing(id);
      setListings(current => current.filter(item => item._id !== id));
    } catch (err) {
      alert(`Could not delete it: ${err.message}`);
    }
  }

  if (loading) return <p className="page">Loading...</p>;
  if (error) return <p className="page error" role="alert">{error}</p>;

  return (
    <main>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage listings={listings} onDelete={deleteListing} />} />
        <Route path="/add" element={<AddListingPage onAdd={addListing} />} />
        <Route path="/listings/:id" element={<ListingPage listings={listings} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  );
}
