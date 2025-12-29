import Button from "../ui/Button";

type PaginationProps = {
  pageNumber: number;
  pageSize?: number;
  totalPages: number;
  totalRecords?: number;
  setPageData: React.Dispatch<
    React.SetStateAction<{
      pageNumber: number;
      pageSize: number;
      totalPages: number;
      totalRecords: number;
    }>
  >;
};

export default function Pagination({
  pageNumber,
  totalPages,
  totalRecords = 0,
  setPageData,
}: PaginationProps) {
  const maxButtons = 5; // max visible page buttons
  let start = Math.max(pageNumber - 2, 1);
  let end = Math.min(start + maxButtons - 1, totalPages);

  // Adjust start if we are near the end
  if (end - start < maxButtons - 1) {
    start = Math.max(end - maxButtons + 1, 1);
  }

  // Generate pages array
  const pages: number[] = [];
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return (
    <div className="d-flex flex-column gap-2">
      {/* Info about total results/pages */}
      <div className="text-sm text-gray-500">
        Showing page {pageNumber} of {totalPages} | Total results:{" "}
        {totalRecords}
      </div>

      {/* Pagination buttons */}
      <div className="d-flex gap-2 flex-wrap">
        <Button
          disabled={pageNumber === 1}
          onClick={() =>
            setPageData((prev) => ({ ...prev, pageNumber: pageNumber - 1 }))
          }
        >
          Prev
        </Button>

        {pages.map((page: number) => (
          <Button
            key={page}
            outline={pageNumber !== page}
            onClick={() =>
              setPageData((prev) => ({ ...prev, pageNumber: page }))
            }
          >
            {page}
          </Button>
        ))}

        <Button
          disabled={pageNumber === totalPages}
          onClick={() =>
            setPageData((prev) => ({ ...prev, pageNumber: pageNumber + 1 }))
          }
        >
          Next
        </Button>
      </div>
    </div>
  );
}
