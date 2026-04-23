const Pagination = ({ page, setPage, totalPages }) => {
    return (
        <div className="flex items-center justify-center gap-4 mt-6">

            <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className={`px-4 py-2 rounded-lg font-medium transition
                ${page === 1
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                        : "bg-white shadow hover:bg-gray-100 text-gray-700"}`}
            >
                ← Previous
            </button>

            <div className="px-4 py-2 bg-blue-500 text-white rounded-lg font-semibold shadow">
                Page {page} / {totalPages}
            </div>

            <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className={`px-4 py-2 rounded-lg font-medium transition
                ${page === totalPages
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                        : "bg-white shadow hover:bg-gray-100 text-gray-700"}`}
            >
                Next →
            </button>

        </div>
    );
};

export default Pagination;