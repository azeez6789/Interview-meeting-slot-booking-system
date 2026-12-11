import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Edit3,
  Mail,
  Save,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";
import { updateAccount } from "../services/authService.js";

export default function Profile() {
  const [accountName, setAccountName] = useState(
    () => sessionStorage.getItem("recruiterAccountName") || "Recruiter",
  );
  const [accountEmail, setAccountEmail] = useState(
    () => sessionStorage.getItem("recruiterAccountEmail") || "Not available",
  );
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [formData, setFormData] = useState({
    fullName: accountName,
    email: accountEmail,
    currentPassword: "",
  });
  const initial = accountName.trim().charAt(0).toUpperCase() || "R";

  const startEditing = () => {
    setFormData({ fullName: accountName, email: accountEmail, currentPassword: "" });
    setError("");
    setNotice("");
    setEditing(true);
  };

  const cancelEditing = () => {
    setEditing(false);
    setError("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");
    setSaving(true);

    try {
      const updatedAccount = await updateAccount(
        sessionStorage.getItem("recruiterAccountId"),
        {
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          currentPassword: formData.currentPassword,
        },
      );
      sessionStorage.setItem("recruiterAccountName", updatedAccount.fullName);
      sessionStorage.setItem("recruiterAccountEmail", updatedAccount.email);
      setAccountName(updatedAccount.fullName);
      setAccountEmail(updatedAccount.email);
      setEditing(false);
      setNotice("Your profile changes have been saved.");
    } catch (updateError) {
      setError(
        updateError?.response?.data?.message ||
          "Unable to save profile changes. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:flex">
      <Sidebar activeView="profile" accountName={accountName} accountEmail={accountEmail} />
      <div className="min-w-0 flex-1">
        <Navbar accountName={accountName} accountEmail={accountEmail} />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-700"
        >
          <ArrowLeft size={17} />
          Back to dashboard
        </Link>

        <div className="mt-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">Account settings</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">My profile</h1>
            <p className="mt-2 text-sm text-slate-500">Your account information and workspace preferences.</p>
          </div>
          <Link
            to="/dashboard"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700"
          >
            <CalendarDays size={17} />
            Open schedule
          </Link>
        </div>

        <section id="profile-account" className="mt-8 scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm shadow-slate-200/50">
          <div className="h-28 bg-gradient-to-r from-indigo-700 via-indigo-600 to-teal-500 sm:h-36" />
          <div className="px-5 pb-6 sm:px-8 sm:pb-8">
            <div className="-mt-10 flex flex-col gap-4 sm:-mt-12 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-4">
                <span className="grid size-20 shrink-0 place-items-center rounded-3xl border-4 border-white bg-indigo-50 text-2xl font-extrabold text-indigo-700 shadow-md sm:size-24">
                  {initial}
                </span>
                <div className="pb-1">
                  <h2 className="text-xl font-extrabold text-slate-900">{accountName}</h2>
                  <p className="mt-1 text-sm font-medium text-slate-500">Recruiter account</p>
                </div>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-700">
                <CheckCircle2 size={15} />
                Account active
              </span>
            </div>
          </div>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <section id="account-settings" className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/40 sm:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-700">
                  <UserRound size={19} />
                </span>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">Personal information</h2>
                  <p className="mt-1 text-sm text-slate-500">Update the name and email associated with your account.</p>
                </div>
              </div>
              {!editing && (
                <button
                  type="button"
                  onClick={startEditing}
                  className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl border border-slate-200 px-3 text-sm font-bold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  <Edit3 size={15} />
                  Edit profile
                </button>
              )}
            </div>

            {notice && (
              <p role="status" className="mt-5 flex items-center gap-2 rounded-xl bg-teal-50 px-4 py-3 text-sm font-medium text-teal-800">
                <CheckCircle2 size={17} />
                {notice}
              </p>
            )}
            {error && (
              <p role="alert" className="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                {error}
              </p>
            )}

            {editing ? (
              <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
                <label className="grid gap-2 text-sm font-semibold text-slate-700">
                  Full name
                  <input
                    required
                    maxLength={100}
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="h-11 rounded-xl border border-slate-200 px-3 text-sm font-normal text-slate-900 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-slate-700">
                  Email address
                  <input
                    required
                    type="email"
                    maxLength={254}
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="h-11 rounded-xl border border-slate-200 px-3 text-sm font-normal text-slate-900 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-slate-700">
                  Current password
                  <input
                    required
                    type="password"
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleChange}
                    autoComplete="current-password"
                    placeholder="Confirm your identity to save changes"
                    className="h-11 rounded-xl border border-slate-200 px-3 text-sm font-normal text-slate-900 outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                  />
                </label>
                <p className="text-xs leading-5 text-slate-500">
                  Your current password is required to protect changes to your account.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-bold text-white transition hover:bg-indigo-700 disabled:cursor-wait disabled:opacity-60"
                  >
                    {saving ? <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <Save size={16} />}
                    {saving ? "Saving..." : "Save changes"}
                  </button>
                  <button
                    type="button"
                    onClick={cancelEditing}
                    disabled={saving}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-60"
                  >
                    <X size={16} />
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <dl className="mt-6 divide-y divide-slate-100">
                <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <dt className="text-sm font-medium text-slate-500">Full name</dt>
                  <dd className="text-sm font-bold text-slate-800">{accountName}</dd>
                </div>
                <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <dt className="flex items-center gap-2 text-sm font-medium text-slate-500">
                    <Mail size={15} />
                    Email address
                  </dt>
                  <dd className="break-all text-sm font-bold text-slate-800">{accountEmail}</dd>
                </div>
                <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <dt className="text-sm font-medium text-slate-500">Account type</dt>
                  <dd className="flex items-center gap-2 text-sm font-bold text-slate-800">
                    Recruiter
                    <Check size={14} className="text-teal-600" />
                  </dd>
                </div>
              </dl>
            )}
          </section>

          <section id="workspace-preferences" className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/40 sm:p-7">
            <div className="flex items-start gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-teal-50 text-teal-700">
                <CalendarDays size={19} />
              </span>
              <div>
                <h2 className="text-base font-extrabold text-slate-900">Workspace preferences</h2>
                <p className="mt-1 text-sm text-slate-500">Your scheduling environment.</p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex gap-3 rounded-2xl bg-slate-50 p-4">
                <Clock3 size={18} className="mt-0.5 shrink-0 text-indigo-600" />
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Time zone</h3>
                  <p className="mt-1 text-sm text-slate-500">Asia / Colombo (GMT +5:30)</p>
                </div>
              </div>
              <div className="flex gap-3 rounded-2xl bg-slate-50 p-4">
                <ShieldCheck size={18} className="mt-0.5 shrink-0 text-teal-600" />
                <div>
                  <h3 className="text-sm font-bold text-slate-800">Shared calendar</h3>
                  <p className="mt-1 text-sm leading-5 text-slate-500">Your bookings are coordinated in the recruiter team schedule.</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <section id="profile-help" className="mt-6 scroll-mt-24 rounded-3xl border border-indigo-100 bg-indigo-50/70 p-5 sm:p-7">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-indigo-700 shadow-sm">
              <ShieldCheck size={19} />
            </span>
            <div>
              <h2 className="text-base font-extrabold text-slate-900">Help with your workspace</h2>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">
                Use the dashboard date selector to review availability. All bookings use Asia/Colombo time, and overlapping appointments are rejected automatically.
              </p>
              <Link to="/dashboard#daily-schedule" className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-indigo-700 hover:text-indigo-900">
                Go to the schedule
                <ArrowLeft size={15} className="rotate-180" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      </div>
    </div>
  );
}
