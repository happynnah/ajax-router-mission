import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header>
      <h1>My Blog</h1>
      <nav>
        <NavLink to="/">Home</NavLink>
        {" | "}
        <NavLink to="/posts">Posts</NavLink>
        {" | "}
        <NavLink to="/posts/new">Write</NavLink>
      </nav>
    </header>
  );
}
export default Header;
