import { usePolicyStore } from "../store/policyContext";

function ChevronLeft() {
  return (
    <svg
      width="10"
      height="16"
      viewBox="0 0 10 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8.5 1.5L1.5 8L8.5 14.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg
      width="10"
      height="16"
      viewBox="0 0 10 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1.5 1.5L8.5 8L1.5 14.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Pagination() {
  const { currentPage, totalPages, setCurrentPage } = usePolicyStore();

  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      className="flex items-center justify-center gap-3 py-8"
      aria-label="Policy list pagination"
    >
      <button
        type="button"
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-primary disabled:cursor-not-allowed disabled:opacity-40"
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Go to previous page"
      >
        <ChevronLeft />
      </button>

      <ul className="flex items-center gap-3">
        {pages.map((page) => {
          const isActive = page === currentPage;

          return (
            <li key={page}>
              <button
                type="button"
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-sm font-semibold ${
                  isActive
                    ? "bg-primary text-white hover:bg-light-grey"
                    : "border border-primary text-primary hover:bg-primary/5 cursor-pointer"
                }`}
                onClick={() => setCurrentPage(page)}
                aria-label={`Go to page ${page}`}
                aria-current={isActive ? "page" : undefined}
              >
                {page}
              </button>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-primary disabled:cursor-not-allowed disabled:opacity-40"
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Go to next page"
      >
        <ChevronRight />
      </button>
    </nav>
  );
}
