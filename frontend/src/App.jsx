import { useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import Header from "./components/Header.jsx";
import HomePage from "./pages/HomePage.jsx";
import ListingPage from "./pages/ListingPage.jsx";
import AddListingPage from "./pages/AddListingPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import initialListings from "./data/listings.js";

export default function App() {
  const [listings, setListings] = useState(initialListings);

  useEffect(() => {
    document.title = `ebd bn'b (${listings.length} listings)`;
  }, [listings]);

  function addListing(listing) {
    setListings(current => [...current, listing]);
  }

  function deleteListing(id) {
    setListings(current => current.filter(item => item._id !== id));
  }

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
