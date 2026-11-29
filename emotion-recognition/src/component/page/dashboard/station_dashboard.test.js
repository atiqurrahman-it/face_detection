import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import { ThemeContext } from "../../../context/ThemeContext";
import StationDashboard from "./station_dashboard";

function renderWithAuth(user) {
  return render(
    <AuthContext.Provider value={{ user, token: "abc123", loading: false, logout: jest.fn() }}>
      <ThemeContext.Provider value={{ theme: "light", toggleTheme: jest.fn() }}>
        <MemoryRouter>
          <StationDashboard />
        </MemoryRouter>
      </ThemeContext.Provider>
    </AuthContext.Provider>
  );
}

const stats = {
  station: { id: 1, name: "Gulshan Thana", code: "DHK-01", division: "Dhaka", district: "Dhaka", thana: "Gulshan" },
  total_criminals: 4,
  wanted: 3,
  repeat_offenders: 1,
  officers: 2,
  by_status: [
    { status: "Wanted", count: 3 },
    { status: "Arrested", count: 1 },
    { status: "Under trial", count: 0 },
    { status: "Convicted", count: 0 },
    { status: "Released", count: 0 },
    { status: "Absconding", count: 0 },
  ],
  top_crime_types: [{ crime_type: "Theft", count: 3 }, { crime_type: "Robbery", count: 1 }],
  criminal_trend: [{ period: "2026-11", count: 4 }],
  recent_criminals: [
    { id: 9, criminal_code: "CR-000009", full_name: "Karim Mia", crime_type: "Theft", status: "Wanted", created_at: "2026-11-20T10:00:00", photo_url: null },
  ],
};

const station = { ...stats.station, criminal_count: 4 };

beforeEach(() => {
  global.fetch = jest.fn((url) =>
    Promise.resolve({ ok: true, json: async () => (url.includes("/stations/") ? station : stats) })
  );
});

test("renders inside AdminLayout with its sidebar navigation and a greeting", async () => {
  renderWithAuth({ role: "user", name: "Field Officer One", username: "officer1", station_id: 1 });

  expect(screen.getByRole("heading", { name: "Station Dashboard" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /criminal search/i })).toBeInTheDocument();
  expect(screen.getByText(/, field officer one/i)).toBeInTheDocument();
  expect(await screen.findByRole("heading", { name: "Gulshan Thana" })).toBeInTheDocument();
});

test("shows station stats, case lifecycle and recent records from the API", async () => {
  renderWithAuth({ role: "user", name: "Officer One", username: "officer1", station_id: 1 });

  expect(await screen.findByText("Karim Mia")).toBeInTheDocument();
  expect(global.fetch.mock.calls.some(([url]) => /\/dashboard\/station-stats$/.test(url))).toBe(true);
  expect(screen.getByText("75% of all records")).toBeInTheDocument();
  expect(screen.getByRole("img", { name: /wanted 3, arrested 1/i })).toBeInTheDocument();
  expect(screen.getByText("Robbery")).toBeInTheDocument();
});

test("only station admins get the Add criminal shortcut", async () => {
  const { unmount } = renderWithAuth({ role: "admin", name: "Admin One", username: "dhk01admin", station_id: 1 });
  // One in the sidebar, one in the dashboard hero.
  expect(await screen.findAllByRole("link", { name: /add criminal/i })).toHaveLength(2);
  unmount();

  renderWithAuth({ role: "user", name: "Officer One", username: "officer1", station_id: 1 });
  await screen.findByText("Karim Mia");
  expect(screen.queryAllByRole("link", { name: /add criminal/i })).toHaveLength(0);
});

test("station admin sees the User Management link, station user does not", async () => {
  const { unmount } = renderWithAuth({ role: "admin", name: "Admin One", username: "dhk01admin", station_id: 1 });
  expect(screen.getByRole("link", { name: /user management/i })).toBeInTheDocument();
  unmount();

  renderWithAuth({ role: "user", name: "Officer One", username: "officer1", station_id: 1 });
  expect(screen.queryByRole("link", { name: /user management/i })).not.toBeInTheDocument();
  await screen.findByText("Karim Mia");
});

test("shows the station name even when the stats request fails", async () => {
  global.fetch = jest.fn((url) =>
    url.includes("/stations/")
      ? Promise.resolve({ ok: true, json: async () => station })
      : Promise.resolve({ ok: false, status: 404, json: async () => ({ detail: "Not Found" }) })
  );
  renderWithAuth({ role: "admin", name: "Admin One", username: "dhk01admin", station_id: 1 });

  expect(await screen.findByRole("heading", { name: "Gulshan Thana" })).toBeInTheDocument();
  expect(await screen.findByRole("alert")).toHaveTextContent(/station stats could not be loaded/i);
});
