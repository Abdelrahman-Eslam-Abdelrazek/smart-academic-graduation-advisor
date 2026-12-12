import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { EmptyState, ErrorState, LoadingState } from './States';

export interface Column<T> {
  header: string;
  /** What to render in the cell. */
  cell: (row: T) => ReactNode;
  align?: 'left' | 'right';
  className?: string;
}

interface Props<T> {
  columns: Column<T>[];
  rows: T[] | undefined;
  rowKey: (row: T) => string | number;
  isLoading?: boolean;
  error?: unknown;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyText?: string;
  onRowClick?: (row: T) => void;
}

/**
 * The standard table. Handles Loading / Error / Empty for you — pass the useQuery values straight in:
 *   <DataTable rows={data?.items} isLoading={isLoading} error={error} onRetry={refetch} … />
 */
export function DataTable<T>({ columns, rows, rowKey, isLoading, error, onRetry, emptyTitle = 'Nothing here yet', emptyText, onRowClick }: Props<T>) {
  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState onRetry={onRetry} />;
  if (!rows?.length) return <EmptyState title={emptyTitle} text={emptyText} />;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="border-b border-slate-300 text-ink-muted font-semibold">
            {columns.map((c) => (
              <th key={c.header} scope="col" className={cn('py-2.5 px-3 first:pl-0 last:pr-0', c.align === 'right' && 'text-right')}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={rowKey(row)}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={cn('border-b border-slate-200 last:border-0', onRowClick && 'cursor-pointer hover:bg-white/70')}
            >
              {columns.map((c) => (
                <td key={c.header} className={cn('py-2.5 px-3 first:pl-0 last:pr-0 text-ink', c.align === 'right' && 'text-right', c.className)}>
                  {c.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
