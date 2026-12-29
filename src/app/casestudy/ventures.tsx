import { ReactNode } from 'react';

/**
 * Shared pieces for the two early ventures (Servtude, Blue Angels).
 * Both pages are short, text-led accounts built from archived records and
 * memory, so they reuse the Cognition Section and add only a header, a
 * plain data table and a closing note.
 */

export function VentureHeader({
  eyebrow,
  title,
  lead,
  meta,
}: {
  eyebrow: string;
  title: string;
  lead: ReactNode;
  meta: { label: string; value: string }[];
}) {
  return (
    <>
      <header className="mx-auto w-full max-w-[820px] px-6">
        <p className="text-sm font-medium text-gray-600">{eyebrow}</p>
        <h1 className="mt-5 text-[40px] font-bold leading-[1.05] tracking-[-0.03em] text-text-primary md:text-[56px]">
          {title}
        </h1>
        <div className="mt-6 space-y-4 text-[20px] leading-[1.6] tracking-[-0.01em] text-text-secondary md:text-[22px]">
          {lead}
        </div>
      </header>
      <dl className="mx-auto mt-14 grid w-full max-w-[820px] grid-cols-2 gap-x-10 gap-y-8 border-t border-gray-200 px-6 pt-10 sm:grid-cols-4">
        {meta.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm text-gray-600">{label}</dt>
            <dd className="mt-2 text-[17px] font-medium leading-[1.45] tracking-[-0.01em] text-text-primary">{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export function DataTable({ head, rows, caption }: { head: string[]; rows: string[][]; caption?: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-[16px] leading-[1.5]">
        {caption ? <caption className="mb-3 text-left text-sm text-gray-600">{caption}</caption> : null}
        <thead>
          <tr className="border-b border-gray-300">
            {head.map(h => (
              <th key={h} scope="col" className="py-2 pr-6 text-sm font-medium text-gray-600">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.join('|')} className="border-b border-gray-200 align-top">
              {r.map((c, i) => (
                <td key={i} className={`py-3 pr-6 ${i === 0 ? 'font-medium text-text-primary' : 'text-text-secondary'}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SourceNote({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[820px] px-6 pb-8">
      <div className="space-y-3 border-t border-gray-200 pt-8 text-base leading-relaxed text-gray-600">{children}</div>
    </div>
  );
}
