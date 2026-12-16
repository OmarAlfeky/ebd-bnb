import { useState } from "react";
import { useNavigate } from "react-router";

export default function AddListingPage({ onAdd }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const navigate = useNavigate();

  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    try {
      await onAdd({ title: title.trim(), pricePerNight: Number(price) });
      navigate("/");
    } catch (err) {
      alert(`Could not save it: ${err.message}`);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="page form" onSubmit={handleSubmit}>
      <h2>Add a listing</h2>
      <label>
        Title
        <input required pattern=".*\S.*" value={title} onChange={e => setTitle(e.target.value)} />
      </label>
      <label>
        Price per night
        <input type="number" required min="0.01" step="0.01" value={price}
          onChange={e => setPrice(e.target.value)} />
      </label>
      <button type="submit" disabled={saving}>Add listing</button>
    </form>
  );
}
