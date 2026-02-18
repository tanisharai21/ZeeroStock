import SearchForm from "./components/SearchForm";
import ResultsTable from "./components/ResultsTable";
import { useSearch } from "./hooks/useSearch";

export default function App() {
  const { results, loading, error, search } = useSearch();

  return (
    <div className="app-wrapper">
      <header className="header">
        <p className="header__eyebrow">Zeerostock / Surplus Inventory</p>
        <h1 className="header__title">
          Find <span>Stock.</span><br />Fast.
        </h1>
        <p className="header__subtitle">
          Search surplus inventory across multiple suppliers in real-time.
        </p>
      </header>

      <SearchForm onSearch={search} loading={loading} />

      {error && (
        <div className="error-banner" role="alert">
          {error}
        </div>
      )}

      {loading && (
        <div className="loading">
          <div className="spinner" />
          Fetching inventory…
        </div>
      )}

      {!loading && results === null && !error && (
        <div className="initial-state">
          Enter filters above and press Search to explore the inventory.
        </div>
      )}

      {!loading && results !== null && (
        <ResultsTable results={results} />
      )}
    </div>
  );
}
