const BADGE_CLASS = {
  hardware:   "badge--hardware",
  machinery:  "badge--machinery",
  electrical: "badge--electrical",
  packaging:  "badge--packaging",
  safety:     "badge--safety",
};

function CategoryBadge({ category }) {
  const cls = BADGE_CLASS[category.toLowerCase()] || "badge--default";
  return <span className={`badge ${cls}`}>{category}</span>;
}

export default function ResultsTable({ results }) {
  if (results.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon">◎</div>
        <div className="empty-state__title">No Results Found</div>
        <div className="empty-state__sub">Try adjusting your filters or broadening your search.</div>
      </div>
    );
  }

  return (
    <>
      <div className="results-meta">
        <span className="results-meta__count">
          <strong>{results.length}</strong> item{results.length !== 1 ? "s" : ""} found
        </span>
      </div>
      <div className="table-wrapper">
        <table className="results-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Supplier</th>
            </tr>
          </thead>
          <tbody>
            {results.map((item) => (
              <tr key={item.id}>
                <td className="col-id">{String(item.id).padStart(3, "0")}</td>
                <td className="col-name">{item.product_name}</td>
                <td><CategoryBadge category={item.category} /></td>
                <td className="col-price">${item.price.toFixed(2)}</td>
                <td className="col-supplier">{item.supplier_name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
