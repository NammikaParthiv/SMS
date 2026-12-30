import { useState } from "react";

const PAGE_SIZE = 10;

export function useDirectoryPagination(items) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;

  return {
    page: currentPage,
    totalPages,
    setPage,
    visibleItems: items.slice(start, start + PAGE_SIZE),
    firstItem: items.length ? start + 1 : 0,
    lastItem: Math.min(start + PAGE_SIZE, items.length),
    totalItems: items.length,
  };
}

export default function DirectoryPagination({ pagination }) {
  const { page, totalPages, setPage, firstItem, lastItem, totalItems } = pagination;

  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Directory pagination" className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 p-4 sm:px-6">
      <p className="text-sm font-semibold text-slate-500">
        Showing {firstItem}–{lastItem} of {totalItems}
      </p>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-indigo-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        <span aria-live="polite" className="text-sm font-bold text-slate-600">{page} / {totalPages}</span>
        <button
          type="button"
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
          className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-indigo-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </nav>
  );
}
