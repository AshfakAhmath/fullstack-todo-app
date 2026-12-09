import "./Header.css";

function Header() {
  return (
    <header>
      <div>
        <h1  className="heading">My Tasks</h1>
        <p>Organize your day, one task at a time.</p>
      </div>

      <button>+ New task</button>
    </header>
  );
}

export default Header;
