import { Link } from './Link';

export type PageRow = { label: string; to: string };

/** Hairline rows, one per link, with a right arrow. */
export function PageRows({ rows }: { rows: PageRow[] }) {
  return (
    <ul className="page-rows">
      {rows.map((row) => (
        <li key={row.to}>
          <Link to={row.to} className="page-row">
            <span>{row.label}</span>
            <span aria-hidden="true" className="page-row-arrow">
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
