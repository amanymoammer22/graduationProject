
export default function Pagination({ page, pagesCount, setPage }) {
  return (
      <div className="flex items-center justify-end mt-6  font-header">
      
          <div className="flex items-center gap-2">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1} className="px-3 py-1 border rounded disabled:opacity-50">
                  Prev
              </button>
              <div className="px-3 py-1 border rounded bg-gray-50">{page}</div>
              <button onClick={() => setPage((p) => Math.min(pagesCount, p + 1))} disabled={page >= pagesCount} className="px-3 py-1 border rounded disabled:opacity-50">
                  Next
              </button>
          </div>
      </div>
  );
}
