import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../../../api/client";
import { useAuth } from "../../../context/AuthContext";
import AdminLayout from "../../layout/AdminLayout";
import ApiImage from "../../common/ApiImage";
import BarChart from "../../common/BarChart";
import Card from "../../common/Card";
import StatusBadge from "../../common/StatusBadge";
import { PlusIcon, SearchIcon, UserCircleIcon } from "../../common/icons";

const TREND_SERIES = { key: "count", label: "Records added", light: "#2a78d6", dark: "#3987e5" };

// The order a case moves through. Absconding sits apart: it can happen at any stage.
const LIFECYCLE = ["Wanted", "Arrested", "Under trial", "Convicted", "Released"];
const OFF_TRACK = "Absconding";

// Same hues as StatusBadge, at bar strength.
const STATUS_BAR = {
  Wanted: "bg-red-500",
  Arrested: "bg-amber-400",
  "Under trial": "bg-orange-500",
  Convicted: "bg-purple-500",
  Released: "bg-green-500",
  Absconding: "bg-slate-400",
};

function formatMonth(period) {
  const [year, month] = period.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, 1));
  return `${date.toLocaleString("en", { month: "short", timeZone: "UTC" })} '${String(year).slice(2)}`;
}

function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function CaseLifecycle({ byStatus, total }) {
  const counts = Object.fromEntries(byStatus.map((row) => [row.status, row.count]));
  const order = [...LIFECYCLE, OFF_TRACK];
  const summary = order.map((s) => `${s} ${counts[s] ?? 0}`).join(", ");

  return (
    <div>
      <div
        role="img"
        aria-label={`Case status: ${summary}`}
        className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
      >
        {total > 0 &&
          order.map((s) =>
            counts[s] ? (
              <div key={s} className={STATUS_BAR[s]} style={{ width: `${(counts[s] / total) * 100}%` }} />
            ) : null
          )}
      </div>

      <ol className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 lg:grid-cols-6">
        {order.map((s, i) => (
          <li
            key={s}
            className={s === OFF_TRACK ? "lg:border-l lg:border-slate-200 lg:pl-4 dark:lg:border-white/15" : ""}
          >
            <div className="flex items-center gap-2 whitespace-nowrap text-xs text-slate-500 dark:text-slate-400">
              <span className={`h-2 w-2 rounded-full ${STATUS_BAR[s]}`} />
              {s === OFF_TRACK ? s : `${i + 1}. ${s}`}
            </div>
            <p className="mt-1 text-xl font-semibold tabular-nums text-slate-900 sm:text-2xl dark:text-white">{counts[s] ?? 0}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Hero({ user, station, stats }) {
  const isAdmin = user.role === "admin";

  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-blue-50 p-5 text-slate-900 shadow-sm ring-1 ring-slate-200 sm:p-8 dark:from-slate-900 dark:to-blue-950 dark:text-white dark:shadow-lg dark:ring-slate-800">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-400/15 blur-3xl dark:bg-blue-500/20"
      />
      <div className="relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <p className="truncate text-sm text-slate-500 dark:text-slate-400">
              {greeting()}, {user.name || user.username}
            </p>
            <h2 className="mt-2 break-words text-2xl font-bold capitalize tracking-tight sm:text-3xl lg:text-4xl">
              {station ? station.name : "Your station"}
            </h2>
            {station && (
              <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
                <span>
                  {station.thana}, {station.district}, {station.division}
                </span>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-700 ring-1 ring-slate-200 dark:bg-white/10 dark:text-slate-200 dark:ring-white/15">
                  {station.code}
                </span>
              </p>
            )}
          </div>

          <div className="flex w-full flex-col gap-3 min-[400px]:flex-row sm:w-auto lg:shrink-0">
            <Link
              to="/station/criminals"
              className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-300 transition-colors hover:bg-slate-50 focus:outline-none dark:bg-white/10 dark:text-white dark:ring-white/20 dark:hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <SearchIcon className="h-4 w-4" />
              Search records
            </Link>
            {isAdmin && (
              <Link
                to="/station/criminals/new"
                className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-emerald-500/30 transition-colors hover:bg-emerald-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
              >
                <PlusIcon className="h-4 w-4" />
                Add criminal
              </Link>
            )}
          </div>
        </div>

        <div className="mt-6 sm:mt-8">
          <h3 className="mb-3 text-sm font-medium text-slate-600 dark:text-slate-300">Where this station's cases stand</h3>
          <CaseLifecycle byStatus={stats?.by_status ?? []} total={stats?.total_criminals ?? 0} />
        </div>
      </div>
    </section>
  );
}

function Metric({ label, value, hint }) {
  return (
    <div className="min-w-0 py-1 lg:px-6 lg:first:pl-0">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl dark:text-white">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{hint}</p>}
    </div>
  );
}

function TopCrimeTypes({ rows }) {
  if (rows.length === 0) {
    return <p className="text-sm text-slate-500 dark:text-slate-400">No records yet.</p>;
  }
  const max = Math.max(...rows.map((r) => r.count));
  return (
    <ul className="space-y-4">
      {rows.map((row) => (
        <li key={row.crime_type}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className="truncate font-medium text-slate-700 dark:text-slate-200">{row.crime_type}</span>
            <span className="tabular-nums text-slate-500 dark:text-slate-400">{row.count}</span>
          </div>
          <div className="mt-1.5 h-2 rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-2 rounded-full bg-blue-600 dark:bg-blue-500"
              style={{ width: `${(row.count / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

function RecentRecords({ rows }) {
  if (rows.length === 0) {
    return (
      <p className="text-sm text-slate-500 dark:text-slate-400">
        No records yet. Records your station adds will show up here.
      </p>
    );
  }
  return (
    <ul className="-my-3 divide-y divide-slate-100 dark:divide-slate-800">
      {rows.map((row) => (
        <li key={row.id} className="flex items-center gap-3 py-3 sm:gap-4">
          {row.photo_url ? (
            <ApiImage
              path={row.photo_url}
              alt=""
              className="h-11 w-11 shrink-0 rounded-full bg-slate-100 object-cover ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700"
            />
          ) : (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-400 ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
              <UserCircleIcon className="h-6 w-6" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium text-slate-900 dark:text-white">{row.full_name}</p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
              {row.criminal_code}, {row.crime_type}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <StatusBadge status={row.status} />
            <span className="hidden text-xs text-slate-400 min-[400px]:inline">{formatDate(row.created_at)}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function StationDashboard() {
  const { user, token } = useAuth();
  const [stats, setStats] = useState(null);
  const [station, setStation] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    apiFetch("/dashboard/station-stats", { token })
      .then(setStats)
      .catch((err) => setError(`Station stats could not be loaded: ${err.message}`));
  }, [token]);

  // Loaded on its own so the station name still shows if the stats request fails.
  useEffect(() => {
    if (!user.station_id) return;
    apiFetch(`/stations/${user.station_id}`, { token })
      .then(setStation)
      .catch(() => {});
  }, [token, user.station_id]);

  const trend = stats?.criminal_trend.map((row) => ({ label: formatMonth(row.period), values: row })) ?? [];
  const total = stats?.total_criminals ?? 0;
  const wanted = stats?.wanted ?? 0;

  return (
    <AdminLayout title="Station Dashboard">
      <div className="space-y-6">
        {error && (
          <p role="alert" className="whitespace-pre-line text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}

        <Hero user={user} station={station ?? stats?.station} stats={stats} />

        <Card>
          <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-slate-200 dark:lg:divide-slate-800">
            <Metric label="Total records" value={total} />
            <Metric
              label="Still wanted"
              value={wanted}
              hint={total ? `${Math.round((wanted / total) * 100)}% of all records` : null}
            />
            <Metric label="Repeat offenders" value={stats?.repeat_offenders ?? 0} />
            <Metric label="Active officers" value={stats?.officers ?? 0} />
          </div>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Records added, last 6 months</h2>
            <BarChart data={trend} series={[TREND_SERIES]} />
          </Card>
          <Card>
            <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Most common crimes</h2>
            <TopCrimeTypes rows={stats?.top_crime_types ?? []} />
          </Card>
        </div>

        <Card>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Recently added</h2>
            <Link
              to="/station/criminals"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              View all records
            </Link>
          </div>
          <RecentRecords rows={stats?.recent_criminals ?? []} />
        </Card>
      </div>
    </AdminLayout>
  );
}
