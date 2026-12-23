import { CATALOGUE } from "@/data/ppe-schema";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-semibold">WORKX PPE for B2B buyers</h1>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {CATALOGUE.map((p) => (
          <li key={p.sku} className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs text-slate-500">{p.sku}</p>
            <h2 className="font-medium">{p.name}</h2>
            <p className="mt-1 text-sm text-slate-600">
              MOQ {p.moq.toLocaleString("en-US")} {p.uom}s
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
