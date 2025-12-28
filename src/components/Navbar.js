import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <Link to="/">Book List</Link> | <Link to="/add">Add Book</Link>
    </div>
  );
};

export default Navbar;