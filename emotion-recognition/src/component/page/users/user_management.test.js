import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import { ThemeContext } from "../../../context/ThemeContext";
import UserManagement from "./user_management";

function renderWithAuth(ui, user = { id: 1, role: "admin", name: "Admin One", username: "dhk01admin", station_id: 1 }) {
  return render(
    <AuthContext.Provider value={{ user, token: "abc123", loading: false, logout: jest.fn() }}>
      <ThemeContext.Provider value={{ theme: "light", toggleTheme: jest.fn() }}>
        <MemoryRouter>{ui}</MemoryRouter>
      </ThemeContext.Provider>
    </AuthContext.Provider>
  );
}

const officerOne = { id: 5, name: "Officer One", username: "officer1", role: "user", station_id: 1, is_active: true };

beforeEach(() => {
  global.fetch = jest.fn();
});

test("renders inside AdminLayout with the sidebar", async () => {
  global.fetch.mockResolvedValueOnce({ ok: true, json: async () => [] });

  renderWithAuth(<UserManagement />);

  expect(screen.getByRole("heading", { name: "User Management" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /criminal search/i })).toBeInTheDocument();
  expect(await screen.findByText(/no users for this station yet/i)).toBeInTheDocument();
});

test("lists station users and deactivates one after confirming", async () => {
  global.fetch
    .mockResolvedValueOnce({ ok: true, json: async () => [officerOne] })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ ...officerOne, is_active: false }) });

  renderWithAuth(<UserManagement />);

  expect(await screen.findByText("officer1")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /^deactivate$/i }));
  const dialog = await screen.findByRole("dialog");
  fireEvent.click(within(dialog).getByRole("button", { name: /^deactivate$/i }));

  await waitFor(() => expect(screen.getByText("Inactive")).toBeInTheDocument());
  expect(global.fetch.mock.calls[1][0]).toMatch(/\/users\/5\/deactivate$/);
  expect(screen.getByRole("button", { name: /^activate$/i })).toBeInTheDocument();
});

test("creating a new station user from the modal appends it to the list", async () => {
  global.fetch
    .mockResolvedValueOnce({ ok: true, json: async () => [] })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 6, name: "Officer Two", username: "officer2", role: "user", station_id: 1, is_active: true }),
    });

  renderWithAuth(<UserManagement />);
  await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1));

  fireEvent.click(screen.getByRole("button", { name: /\+ add user/i }));
  fireEvent.change(screen.getByLabelText(/^name/i), { target: { value: "Officer Two" } });
  fireEvent.change(screen.getByLabelText(/^username/i), { target: { value: "officer2" } });
  fireEvent.change(screen.getByLabelText(/^password/i), { target: { value: "officerpass2" } });
  fireEvent.click(screen.getByRole("button", { name: /^add user$/i }));

  expect(await screen.findByText("officer2")).toBeInTheDocument();
  expect(JSON.parse(global.fetch.mock.calls[1][1].body)).toMatchObject({ username: "officer2", role: "user" });
});

test("does not show a deactivate button on the current user's own row", async () => {
  global.fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => [officerOne, { id: 9, name: "Self Admin", username: "selfadmin", role: "admin", station_id: 1, is_active: true }],
  });

  renderWithAuth(<UserManagement />, { id: 9, role: "admin", name: "Self Admin", username: "selfadmin", station_id: 1 });

  await screen.findByText("officer1");

  expect(screen.getAllByRole("button", { name: /deactivate/i })).toHaveLength(1);
});
