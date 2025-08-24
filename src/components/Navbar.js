
import React, { useContext } from "react";
import { AuthContext } from "../AuthContext";

const Navbar = () => {
  const { isAuthenticated, toggleAuth } = useContext(AuthContext);

  return (
    <nav style={{ background: "#eee", padding: "10px" }}>
      <button onClick={toggleAuth}>
        {isAuthenticated ? "Logout" : "Login"}
      </button>
    </nav>
  );
};

export default Navbar;

