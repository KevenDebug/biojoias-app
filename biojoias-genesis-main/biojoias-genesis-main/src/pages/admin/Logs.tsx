// src/pages/admin/Logs.tsx
// Exibe log de atividades — futuramente conectar à rota GET /admin/logs

const mockLogs = [
  { hora: "31/07 14:22", usuario: "maria@artesao.com", acao: "CREATE", recurso: "joia BIO-7291" },
  { hora: "31/07 13:10", usuario: "admin@biojoias.com", acao: "UPDATE", recurso: "usuário João" },
  { hora: "31/07 11:45", usuario: "joao@artesao.com",  acao: "CREATE", recurso: "historico BIO-7290" },
  { hora: "31/07 09:00", usuario: "admin@biojoias.com", acao: "DELETE", recurso: "joia BIO-7200" },
];

const acaoCor: Record<string, string> = {
  CREATE: "bg-emerald-900/30 text-emerald-400",
  UPDATE: "bg-amber-900/30 text-amber-400",
  DELETE: "bg-red-900/30 text-red-400",
};

export default function Logs() {
  return (
    <div>
      <h1 className="font-serif text-3xl text-[#C9A84C] mb-1">Logs</h1>
      <p className="text-sm text-[#7A7570] mb-8">Atividades recentes do sistema</p>
      <div className="bg-[#161616] border border-[#2E2E2E] rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr>{["Hora","Usuário","Ação","Recurso"].map(h =>
              <th key={h} className="px-4 py-3 text-left text-[10px] uppercase tracking-widest text-[#7A7570] border-b border-[#2E2E2E]">{h}</th>
            )}</tr>
          </thead>
          <tbody>
            {mockLogs.map((l, i) => (
              <tr key={i} className="border-b border-[#1a1a1a] hover:bg-[#1E1E1E] transition">
                <td className="px-4 py-3.5 text-xs text-[#7A7570]">{l.hora}</td>
                <td className="px-4 py-3.5 text-sm">{l.usuario}</td>
                <td className="px-4 py-3.5">
                  <span className={`text-[11px] px-2.5 py-0.5 rounded-full ${acaoCor[l.acao]}`}>{l.acao}</span>
                </td>
                <td className="px-4 py-3.5 text-sm text-[#7A7570]">{l.recurso}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
