import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <section className="page">
      <h2>Page not found</h2>
      <Link to="/">Back to all listings</Link>
    </section>
  );
}
