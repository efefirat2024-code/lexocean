export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl px-8 py-10">
      <h1 className="text-2xl font-semibold tracking-tight text-navy">
        Settings
      </h1>
      <p className="mt-1 text-sm text-muted">
        Manage your account and workspace preferences.
      </p>

      <div className="mt-8 rounded-2xl border border-border bg-white p-8">
        <h2 className="text-sm font-semibold text-navy">Profile</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className="text-xs font-medium text-muted">Name</label>
            <input
              defaultValue="Demo User"
              disabled
              className="mt-1 w-full rounded-lg border border-border bg-slate-50 px-3 py-2 text-sm text-navy"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted">Email</label>
            <input
              defaultValue="demo@lexocean.ai"
              disabled
              className="mt-1 w-full rounded-lg border border-border bg-slate-50 px-3 py-2 text-sm text-navy"
            />
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-white p-8">
        <h2 className="text-sm font-semibold text-navy">Workspace</h2>
        <p className="mt-2 text-sm text-muted">
          Team workspaces, billing, and integrations are coming soon.
        </p>
      </div>
    </div>
  );
}
