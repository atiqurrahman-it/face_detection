import { Link } from "react-router-dom";

/**
 * Explains an empty station dropdown: still loading, failed, or the chosen
 * district simply has no station yet (with a shortcut to create one).
 */
export default function StationAvailabilityHint({ district, loading, error, count, canCreate = false }) {
  if (!district) return null;
  if (loading) {
    return <p className="text-sm text-slate-500 dark:text-slate-400">Loading stations…</p>;
  }
  if (error) {
    return <p className="text-sm text-red-600 dark:text-red-400">Could not load stations: {error}</p>;
  }
  if (count > 0) return null;
  return (
    <p className="text-sm text-amber-600 dark:text-amber-400">
      No station in {district} yet.
      {canCreate && (
        <>
          {" "}
          <Link to="/admin/stations/new" className="font-medium underline">
            Create a station
          </Link>
        </>
      )}
    </p>
  );
}
