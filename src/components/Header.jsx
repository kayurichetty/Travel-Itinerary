const banner = `${import.meta.env.BASE_URL}header-banner.jpg`;

export default function Header() {
  return (
    <header
      className="header"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.25), rgba(0, 0, 0, 0.45)), url(${banner})`,
      }}
    >
      <div className="container">
        <h1>Chetty Trip to Mauritius</h1>
      </div>
    </header>
  );
}
