import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "../../../api/client";
import { useAuth } from "../../../context/AuthContext";
import { focusFirstError, hasErrors, validateForm } from "../../../utils/validation";
import AdminLayout from "../../layout/AdminLayout";
import Button from "../../common/Button";
import Card from "../../common/Card";
import DataTable from "../../common/DataTable";
import FormField from "../../common/FormField";
import Modal from "../../common/Modal";
import Pagination from "../../common/Pagination";

const USER_RULES = {
  name: { label: "Name", required: true },
  username: { label: "Username", required: true },
  password: { label: "Password", required: true, minLength: 8 },
};

const inputClasses =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white";

const emptyForm = { name: "", username: "", password: "" };

function ActiveBadge({ active }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        active
          ? "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400"
          : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
      }`}
    >
      {active ? "Active" : "Inactive"}
    </span>
  );
}

export default function UserManagement() {
  const { token, user } = useAuth();
  const stationId = user.station_id;

  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState("10");

  const [isModalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [creating, setCreating] = useState(false);

  const [pendingAction, setPendingAction] = useState(null);
  const [updating, setUpdating] = useState(false);

  const fetchUsers = useCallback(
    () =>
      apiFetch(`/stations/${stationId}/users`, { token })
        .then(setUsers)
        .catch((err) => setError(err.message)),
    [token, stationId]
  );

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  function openModal() {
    setForm(emptyForm);
    setFieldErrors({});
    setFormError(null);
    setModalOpen(true);
  }

  function updateField(field) {
    return (e) => {
      setFieldErrors((errs) => (errs[field] ? { ...errs, [field]: undefined } : errs));
      setForm((f) => ({ ...f, [field]: e.target.value }));
    };
  }

  async function handleCreate(e) {
    e.preventDefault();
    setFormError(null);
    const errors = validateForm(form, USER_RULES);
    setFieldErrors(errors);
    if (hasErrors(errors)) {
      focusFirstError(errors, "user_");
      return;
    }
    setCreating(true);
    try {
      const created = await apiFetch(`/stations/${stationId}/users`, {
        method: "POST",
        body: { ...form, role: "user" },
        token,
      });
      setUsers((prev) => [...prev, created]);
      setModalOpen(false);
    } catch (err) {
      if (err.fieldErrors) setFieldErrors(err.fieldErrors);
      else setFormError(err.message);
    } finally {
      setCreating(false);
    }
  }

  async function confirmAction() {
    if (!pendingAction) return;
    setError(null);
    setUpdating(true);
    try {
      const updated = await apiFetch(`/users/${pendingAction.user.id}/${pendingAction.action}`, {
        method: "PATCH",
        token,
      });
      setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
      setPendingAction(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating(false);
    }
  }

  const activeCount = users.filter((u) => u.is_active).length;
  const totalPages = Math.max(1, Math.ceil(users.length / Number(pageSize)));
  const pageRows = users.slice((page - 1) * Number(pageSize), page * Number(pageSize));

  const columns = [
    {
      key: "name",
      header: "Name",
      render: (row) => (
        <div>
          <p className="break-words font-medium text-slate-900 dark:text-white">
            {row.name}
            {row.id === user.id && <span className="ml-2 text-xs font-normal text-slate-400">(you)</span>}
          </p>
          <p className="break-all text-xs text-slate-400">{row.username}</p>
        </div>
      ),
    },
    { key: "role", header: "Role", render: (row) => <span className="capitalize">{row.role.replace("_", " ")}</span> },
    { key: "status", header: "Status", render: (row) => <ActiveBadge active={row.is_active} /> },
    {
      key: "actions",
      header: "Action",
      render: (row) =>
        row.id !== user.id ? (
          <button
            type="button"
            onClick={() => setPendingAction({ user: row, action: row.is_active ? "deactivate" : "activate" })}
            className={
              row.is_active
                ? "text-sm font-medium text-red-600 hover:underline dark:text-red-400"
                : "text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400"
            }
          >
            {row.is_active ? "Deactivate" : "Activate"}
          </button>
        ) : null,
    },
  ];

  const isDeactivate = pendingAction?.action === "deactivate";

  return (
    <AdminLayout title="User Management">
      <div className="space-y-6">
        {error && (
          <p role="alert" className="whitespace-pre-line text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        <Card>
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Station users</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {users.length} total, {activeCount} active
              </p>
            </div>
            <Button type="button" onClick={openModal} className="w-full sm:w-auto">
              + Add User
            </Button>
          </div>
          <DataTable columns={columns} rows={pageRows} keyField="id" emptyMessage="No users for this station yet." />
          {users.length > 0 && (
            <div className="mt-4">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
                pageSize={pageSize}
                totalItems={users.length}
                onPageSizeChange={(value) => {
                  setPageSize(value);
                  setPage(1);
                }}
              />
            </div>
          )}
        </Card>
      </div>

      <Modal open={isModalOpen} onClose={() => setModalOpen(false)} title="Add User">
        <form onSubmit={handleCreate} noValidate className="grid gap-4">
          <FormField label="Name" htmlFor="user_name" required error={fieldErrors.name}>
            <input id="user_name" value={form.name} onChange={updateField("name")} className={inputClasses} />
          </FormField>
          <FormField label="Username" htmlFor="user_username" required error={fieldErrors.username}>
            <input
              id="user_username"
              autoComplete="off"
              value={form.username}
              onChange={updateField("username")}
              className={inputClasses}
            />
          </FormField>
          <FormField label="Password" htmlFor="user_password" required error={fieldErrors.password}>
            <input
              id="user_password"
              type="password"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              value={form.password}
              onChange={updateField("password")}
              className={inputClasses}
            />
          </FormField>
          <p className="text-xs text-slate-500 dark:text-slate-400">New users join this station with the User role.</p>
          {formError && (
            <p role="alert" className="whitespace-pre-line text-sm text-red-600 dark:text-red-400">
              {formError}
            </p>
          )}
          <Button type="submit" disabled={creating}>
            {creating ? "Adding…" : "Add user"}
          </Button>
        </form>
      </Modal>

      <Modal
        open={!!pendingAction}
        onClose={() => setPendingAction(null)}
        title={isDeactivate ? "Deactivate user" : "Activate user"}
      >
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {isDeactivate ? "Deactivate" : "Activate"}{" "}
          <span className="font-medium text-slate-900 dark:text-white">{pendingAction?.user.name}</span> (
          {pendingAction?.user.username})?{" "}
          {isDeactivate ? "They will no longer be able to log in." : "They will be able to log in again."}
        </p>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button type="button" variant="secondary" onClick={() => setPendingAction(null)} disabled={updating}>
            Cancel
          </Button>
          <Button type="button" variant={isDeactivate ? "danger" : "primary"} onClick={confirmAction} disabled={updating}>
            {updating ? "Saving…" : isDeactivate ? "Deactivate" : "Activate"}
          </Button>
        </div>
      </Modal>
    </AdminLayout>
  );
}
