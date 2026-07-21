import * as React from "react"
import type { SVGProps } from "react"

export const DatabaseLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 160 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    {/* Simple monogram circle */}
    <circle cx="18" cy="20" r="16" className="fill-indigo-600 dark:fill-indigo-500" />
    <text
      x="18"
      y="25"
      textAnchor="middle"
      className="fill-white"
      style={{ fontSize: "14px", fontWeight: 700, fontFamily: "Inter, system-ui, sans-serif" }}
    >
      MR
    </text>

    {/* Name text */}
    <text
      x="42"
      y="26"
      className="fill-gray-900 dark:fill-gray-50"
      style={{
        fontSize: "18px",
        fontWeight: 600,
        fontFamily: "Inter, system-ui, sans-serif",
        letterSpacing: "-0.02em",
      }}
    >
      Mohit Raj
    </text>
  </svg>
)
