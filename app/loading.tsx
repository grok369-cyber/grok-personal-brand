export default function Loading() {
  return (
    <section className="loading-page" aria-label="Loading page content" aria-busy="true">
      <div className="skeleton-block loading-kicker" />
      <div className="skeleton-block loading-heading" />
      <div className="skeleton-block loading-heading short" />
      <div className="skeleton-block loading-copy" />
      <div className="skeleton-block loading-copy short" />
      <div className="loading-grid" aria-hidden="true">
        {[1, 2, 3].map((item) => (
          <div className="loading-card" key={item}>
            <div className="skeleton-block loading-card-media" />
            <div className="skeleton-block loading-line" />
            <div className="skeleton-block loading-line short" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading the next page.</span>
    </section>
  );
}
