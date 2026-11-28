const records = [
  { id: "PO-1042", dept: "Procurement", status: "Approved", color: "bg-mint/20 text-mint border border-mint/30" },
  { id: "PO-1041", dept: "Operations",  status: "In Review",color: "bg-peach/20 text-peach border border-peach/30" },
  { id: "SO-0987", dept: "Sales",       status: "Approved", color: "bg-mint/20 text-mint border border-mint/30" },
  { id: "HR-0233", dept: "People",      status: "Draft",    color: "bg-sky/20 text-sky border border-sky/30" },
];

const fields = ["Record ID", "Department", "Owner", "Amount"];

export default function ErpMockup() {
  return (
    <div
      className="overflow-hidden rounded-2xl shadow-glass-lg"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.10)",
        backdropFilter: "blur(16px)",
      }}
    >
      {/* Window chrome */}
      <div
        className="flex items-center gap-2 px-4 py-2.5"
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(255,255,255,0.03)",
        }}
      >
        <span className="h-2.5 w-2.5 rounded-full bg-blush/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-peach/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
        <span className="ml-3 text-[11px] font-semibold text-inkdim">erp / records</span>
      </div>

      <div className="grid sm:grid-cols-[1fr_9rem]">
        {/* Main table area */}
        <div className="min-w-0 p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-inkdim">
              Business Records
            </span>
            <span
              className="rounded-lg px-2.5 py-1 text-[9px] font-bold text-white"
              style={{ background: "linear-gradient(135deg,#5EEAD4,#38BDF8)" }}
            >
              + New Record
            </span>
          </div>

          <div
            className="mt-2.5 overflow-hidden rounded-xl"
            style={{ border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <table className="w-full text-left text-[10px]">
              <thead>
                <tr
                  className="text-[9px] uppercase tracking-wider text-inkdim"
                  style={{ background: "rgba(255,255,255,0.04)" }}
                >
                  <th className="px-2 py-1.5 font-bold">ID</th>
                  <th className="px-2 py-1.5 font-bold">Department</th>
                  <th className="px-2 py-1.5 font-bold">Status</th>
                </tr>
              </thead>
              <tbody>
                {records.map((r) => (
                  <tr
                    key={r.id}
                    style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
                  >
                    <td className="px-2 py-2 font-bold text-sky">{r.id}</td>
                    <td className="px-2 py-2 text-inksub">{r.dept}</td>
                    <td className="px-2 py-2">
                      <span className={`rounded-full px-2 py-0.5 text-[8px] font-bold ${r.color}`}>
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* New entry sidebar */}
        <div
          className="border-t p-3 sm:border-l sm:border-t-0"
          style={{
            borderColor: "rgba(255,255,255,0.07)",
            background: "rgba(255,255,255,0.02)",
          }}
        >
          <p className="text-[9px] font-bold uppercase tracking-wider text-inkdim">New Entry</p>
          {fields.map((f, i) => (
            <div key={f} className="mt-2">
              <span className="text-[8.5px] font-bold text-inksub">{f}</span>
              <div
                className="mt-0.5 rounded-md px-2 py-1.5 text-[8.5px] text-inkdim"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: i === 3
                    ? "1px solid rgba(244,114,182,0.30)"
                    : "1px solid rgba(255,255,255,0.08)",
                  color: i === 3 ? "#FDBA9A" : undefined,
                }}
              >
                {i === 3 ? "₹ Amount" : i === 0 ? "AUTO-1043" : "Select…"}
              </div>
            </div>
          ))}
          <div
            className="mt-3 rounded-lg py-1.5 text-center text-[9px] font-bold text-white"
            style={{ background: "linear-gradient(135deg,#5EEAD4,#38BDF8)" }}
          >
            Save Record
          </div>
        </div>
      </div>
    </div>
  );
}
