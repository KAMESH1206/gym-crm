"use client";
import React, { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div style={styles.wrapper}>
      <div style={styles.imageSection} />
      <div style={styles.formSection}>{children}</div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    height: "100vh",
    fontFamily: "Inter, sans-serif",
  },
  imageSection: {
    flex: 1,
    backgroundImage:
      "url(https://images.unsplash.com/photo-1599058917212-d750089bc07e)",
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  formSection: {
    flex: 1,
    padding: "60px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#fff",
  },
};
