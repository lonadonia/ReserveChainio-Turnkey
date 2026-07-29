export default function Loading() {
  return (
    <section className="section" aria-label="Loading ReserveChain content">
      <div className="container">
        <span className="sr-only">Loading</span>
        <div className="skeleton" style={{ minHeight: "24rem" }} />
        <div className="grid grid-3" style={{ marginTop: "1rem" }}>
          <div className="skeleton" style={{ minHeight: "12rem" }} />
          <div className="skeleton" style={{ minHeight: "12rem" }} />
          <div className="skeleton" style={{ minHeight: "12rem" }} />
        </div>
      </div>
    </section>
  );
}
