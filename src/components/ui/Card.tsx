export default function Card({ children }: { children: React.ReactNode }) {
  return <div className="p-4 bg-slate-800 rounded">{children}</div>;
}
