
import React, { useContext } from "react";
import { AuthContext } from "../AuthContext";

const Footer = () => {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <footer style={{ background: "#eee", padding: "10px" }}>
      {isAuthenticated ? "Welcome, User" : "Please log in"}
    </footer>
  );
};

export default Footer;

