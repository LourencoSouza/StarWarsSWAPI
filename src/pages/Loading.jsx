  import React from "react";
import "./Loading.css";
import { Navbar } from "../components/Navbar";

export default function Loading() {
  return (
    <>
    <Navbar />
    <div className="loading-container">
      <div className="lightsaber" />
    </div>
    </>
  );
}
