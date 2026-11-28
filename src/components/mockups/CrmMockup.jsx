const stages = [
  { label: "New",         count: 18, color: "rgba(56,189,248,0.65)"  },
  { label: "Contacted",   count: 11, color: "rgba(94,234,212,0.65)"  },
  { label: "Qualified",   count:  7, color: "rgba(167,139,250,0.65)" },
  { label: "Negotiation", count:  4, color: "rgba(253,186,154,0.65)" },
  { label: "Won",         count:  3, color: "rgba(94,234,212,0.95)"  },
];

const leads = [
  { name: "Priya Nair",      company: "Texonic Fabrics",      status: "Qualified",  statusColor: "bg-lav/20 text-lav border border-lav/25",      activity: "Follow-up", amount: "₹1.4L" },
  { name: "Arjun Mehta",     company: "Novastrat Consulting", status: "Contacted",  statusColor: "bg-mint/20 text-mint border border-mint/25",    activity: "Email sent", amount: "₹85K" },
  { name: "Sara Fernandes",  company: "Bluewave Logistics",   status: "Won",        statusColor: "bg-mint/30 text-mint border border-mint/40",    activity: "Signed",    amount: "₹2.1L" },
  { name: "Karan Shah",      company: "Zen Retail",           status: "New",        statusColor: "bg-sky/20 text-sky border border-sky/25",       activity: "Assigned",  amount: "₹60K" },
];

export default function CrmMockup() {
  return (
    <div
      className="overflow-hidden rounded-2xl shadow-glass-lg"
      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.10)", backdropFilter: "blur(16px)" }}
    >
      {/* Window chrome */}
      <div
        className="flex items-center gap-2 px-4 py-2.5"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)" }}
      >
        <span className="h-2.5 w-2.5 rounded-full bg-blush/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-peach/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-mint/70" />
        <span className="ml-3 text-[11px] font-semibold text-inkdim">crm / leads</span>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div
          className="hidden w-28 shrink-0 flex-col gap-1 p-3 sm:flex"
          style={{ borderRight: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.02)" }}
        >
          {["Dashboard", "Leads", "Activities", "Users"].map((s, i) => (
            <span
              key={s}
              className={`rounded-lg px-2.5 py-1.5 text-[10px] font-bold ${
                i === 1
                  ? "text-white"
                  : "text-inkdim"
              }`}
              style={i === 1 ? { background: "linear-gradient(135deg,#38BDF8,#A78BFA)" } : {}}
            >
              {s}
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1 p-3.5">
          {/* Pipeline bars */}
          <div className="flex items-end gap-1.5">
            {stages.map((s) => (
              <div key={s.label} className="flex-1 text-center">
                <div
                  className="mx-auto w-full rounded-t-md"
                  style={{ height: `${8 + s.count * 2.2}px`, background: s.color }}
                />
                <span className="mt-1 block text-[8px] font-bold uppercase tracking-wide text-inkdim">
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          {/* Table */}
          <div
            className="mt-3 overflow-hidden rounded-xl"
            style={{ border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <table className="w-full text-left text-[10px]">
              <thead>
                <tr
                  className="text-[9px] uppercase tracking-wider text-inkdim"
                  style={{ background: "rgba(255,255,255,0.04)" }}
                >
                  <th className="px-2 py-1.5 font-bold">Lead</th>
                  <th className="px-2 py-1.5 font-bold">Status</th>
                  <th className="hidden px-2 py-1.5 font-bold sm:table-cell">Activity</th>
                  <th className="px-2 py-1.5 text-right font-bold">Value</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((l, i) => (
                  <tr
                    key={l.name}
                    style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
                  >
                    <td className="px-2 py-2">
                      <span className="font-bold text-ink">{l.name}</span>
                      <span className="block text-[9px] text-inkdim">{l.company}</span>
                    </td>
                    <td className="px-2 py-2">
                      <span className={`rounded-full px-2 py-0.5 text-[8px] font-bold ${l.statusColor}`}>
                        {l.status}
                      </span>
                    </td>
                    <td className="hidden px-2 py-2 text-inkdim sm:table-cell">{l.activity}</td>
                    <td className="px-2 py-2 text-right font-bold text-sky">{l.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
