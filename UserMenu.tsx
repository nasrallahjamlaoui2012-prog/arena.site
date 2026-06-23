import { useMemo, useState } from "react";

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "admin2026";
const ADMIN_AUTH_KEY = "codecraft_admin_unlocked";

type LocalUser = {
  id: string;
  name: string;
  email: string;
  provider?: string;
  createdAt?: string;
};

type Lead = {
  id: string;
  created_at?: string;
  name?: string;
  email?: string;
  type?: string;
  budget?: string;
  message?: string;
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminPanel({ onBack }: { onBack: () => void }) {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(ADMIN_AUTH_KEY) === "1");
  const [password, setPassword] = useState("");
  const [refreshIndex, setRefreshIndex] = useState(0);

  const data = useMemo(() => {
    const usersRaw = readJson<(LocalUser & { passwordHash?: string })[]>("codecraft_users", []);
    const users = usersRaw.map(({ passwordHash, ...u }) => u);
    const leads = readJson<Lead[]>("codecraft_leads", []);
    const enrollments = readJson<any[]>("codecraft_enrollments", []);
    const tutorialProgress = readJson<Record<string, number[]>>("codecraft_tutorial_progress", {});
    const practice = readJson<Record<string, string>>("codecraft_practice", {});

    const completedTutorialSteps = Object.values(tutorialProgress).reduce((sum, steps) => sum + steps.length, 0);
    const practiceAnswers = Object.keys(practice).length;

    return {
      users,
      leads,
      enrollments,
      tutorialProgress,
      practice,
      completedTutorialSteps,
      practiceAnswers,
    };
  }, [refreshIndex]);

  function unlock(e: React.FormEvent) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, "1");
      setUnlocked(true);
    }
  }

  function exportAll() {
    downloadJson(`codecraft-admin-export-${new Date().toISOString().slice(0, 10)}.json`, data);
  }

  function clearDemoData() {
    if (!confirm("Supprimer les leads, progressions et exercices ? Les comptes utilisateurs seront conserves.")) return;
    [
      "codecraft_leads",
      "codecraft_enrollments",
      "codecraft_tutorial_progress",
      "codecraft_practice",
    ].forEach((key) => localStorage.removeItem(key));
    setRefreshIndex((n) => n + 1);
  }

  if (!unlocked) {
    return (
      <main className="relative z-10 min-h-screen pt-28 pb-20 flex items-center">
        <div className="mx-auto max-w-md px-6 w-full">
          <button onClick={onBack} className="mb-6 text-sm text-white/55 hover:text-cyan-300 transition">
            Retour au site
          </button>
          <form onSubmit={unlock} className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl">
            <div className="text-xs uppercase tracking-[0.35em] text-cyan-300 mb-4">Administration</div>
            <h1 className="text-3xl font-bold text-white mb-3">Centre administrateur</h1>
            <p className="text-white/60 text-sm mb-6">
              Entrez le mot de passe administrateur pour consulter les donnees et exporter les statistiques.
            </p>
            <label className="block text-xs uppercase tracking-wider text-white/45 mb-2">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="admin2026"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 outline-none focus:border-cyan-400/50"
            />
            <button className="mt-5 w-full rounded-xl bg-gradient-to-r from-cyan-400 via-violet-500 to-fuchsia-500 py-3 font-bold text-white shadow-lg shadow-violet-500/30">
              Acceder au dashboard
            </button>
            <p className="mt-4 text-center text-[11px] text-white/35">
              Mot de passe demo : <span className="font-mono text-cyan-300">admin2026</span>
            </p>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="relative z-10 min-h-screen pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <button onClick={onBack} className="mb-5 text-sm text-white/55 hover:text-cyan-300 transition">
              Retour au site
            </button>
            <div className="text-xs uppercase tracking-[0.35em] text-cyan-300 mb-3">Dashboard prive</div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white">Centre administrateur</h1>
            <p className="mt-3 text-white/60 max-w-2xl">
              Vue d'ensemble des comptes, demandes, progressions de cours et exercices sauvegardes.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setRefreshIndex((n) => n + 1)} className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white/75 hover:bg-white/10">
              Actualiser
            </button>
            <button onClick={exportAll} className="rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-2.5 text-sm font-bold text-white">
              Export JSON
            </button>
            <button onClick={clearDemoData} className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-200 hover:bg-red-500/15">
              Nettoyer demo
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 mb-8">
          <Stat value={String(data.users.length)} label="Utilisateurs" />
          <Stat value={String(data.leads.length)} label="Demandes contact" />
          <Stat value={String(data.completedTutorialSteps)} label="Etapes terminees" />
          <Stat value={String(data.practiceAnswers)} label="Codes sauvegardes" />
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          <Panel title="Utilisateurs" className="lg:col-span-5">
            <div className="space-y-3">
              {data.users.length === 0 ? <Empty label="Aucun utilisateur" /> : data.users.slice(0, 8).map((user) => (
                <div key={user.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <div className="font-semibold text-white">{user.name}</div>
                  <div className="text-xs text-white/50">{user.email}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-wider text-cyan-300">{user.provider || "email"}</div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Leads et demandes" className="lg:col-span-7">
            <div className="space-y-3">
              {data.leads.length === 0 ? <Empty label="Aucune demande pour le moment" /> : data.leads.slice(0, 6).map((lead) => (
                <div key={lead.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between gap-3 mb-1">
                    <div className="font-semibold text-white">{lead.name || "Sans nom"}</div>
                    <div className="text-[10px] uppercase tracking-wider text-white/35">{lead.budget || "budget ?"}</div>
                  </div>
                  <div className="text-xs text-cyan-300 mb-2">{lead.email || "email non renseigne"} · {lead.type || "type ?"}</div>
                  <p className="text-sm text-white/60 line-clamp-2">{lead.message || "Aucun message"}</p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Progression apprentissage" className="lg:col-span-12">
            <MiniMetric label="Inscriptions cours" value={data.enrollments.length} />
            <MiniMetric label="Reponses code sauvegardees" value={data.practiceAnswers} />
            <MiniMetric label="Groupes tutoriels suivis" value={Object.keys(data.tutorialProgress).length} />
          </Panel>
        </div>
      </div>
    </main>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="bg-bg-800/80 backdrop-blur-md p-5 text-center">
      <div className="text-3xl font-bold gradient-text mb-1">{value}</div>
      <div className="text-[10px] uppercase tracking-[0.25em] text-white/45">{label}</div>
    </div>
  );
}

function Panel({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-white/10 bg-white/[0.03] p-5 ${className}`}>
      <div className="text-xs uppercase tracking-[0.25em] text-cyan-300 mb-4">{title}</div>
      {children}
    </section>
  );
}

function Empty({ label }: { label: string }) {
  return <div className="rounded-xl border border-white/10 bg-white/[0.02] p-8 text-center text-sm text-white/40">{label}</div>;
}

function MiniMetric({ label, value }: { label: string; value: number }) {
  return (
    <div className="mb-3 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4">
      <span className="text-sm text-white/65">{label}</span>
      <span className="text-2xl font-bold text-cyan-300">{value}</span>
    </div>
  );
}