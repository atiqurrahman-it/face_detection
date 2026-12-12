import { useEffect, useState } from "react";
import { apiFetch } from "../api/client";

const PAGE_LIMIT = 100;

/**
 * Every station in one district, fetched from the backend with the district
 * filter (and all result pages), so the list never misses stations the way a
 * single global `/stations?limit=100` call does once there are >100 stations.
 */
export async function fetchStationsInDistrict(token, division, district) {
  const all = [];
  let page = 1;
  let totalPages = 1;
  do {
    const params = new URLSearchParams({ division, district, page: String(page), limit: String(PAGE_LIMIT) });
    const response = await apiFetch(`/stations?${params.toString()}`, { token });
    all.push(...response.data);
    totalPages = response.pagination?.totalPages ?? 1;
    page += 1;
  } while (page <= totalPages);
  return all;
}

/**
 * Stations for the chosen division + district. Empty (and not loading) until
 * both are chosen or when `enabled` is false.
 */
export default function useDistrictStations(token, division, district, enabled = true) {
  const [state, setState] = useState({ stations: [], loading: false, error: null });

  useEffect(() => {
    if (!enabled || !division || !district) {
      setState({ stations: [], loading: false, error: null });
      return undefined;
    }
    let cancelled = false;
    setState({ stations: [], loading: true, error: null });
    fetchStationsInDistrict(token, division, district)
      .then((stations) => {
        if (!cancelled) setState({ stations, loading: false, error: null });
      })
      .catch((err) => {
        if (!cancelled) setState({ stations: [], loading: false, error: err.message });
      });
    return () => {
      cancelled = true;
    };
  }, [token, division, district, enabled]);

  return state;
}
