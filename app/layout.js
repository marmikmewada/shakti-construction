import "./globals.css"

export const metadata = {
  title: "Shakti Construction Manpower Services | Labour Supply Gujarat",
  description:
    "Trusted construction labour supply and sub-contracting work in Gujarat. Serving Gandhinagar, Ahmedabad, Mehsana with skilled teams for plastering, flooring, waterproofing.",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
