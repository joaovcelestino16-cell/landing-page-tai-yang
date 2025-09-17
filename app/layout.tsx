import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Instituto Tai Yang - Acupuntura Médica",
  description: "Tratamento especializado para aliviar dores, reduzir estresse e melhorar sua qualidade de vida"
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, padding: 0 }}>
        {children}
      </body>
    </html>
  )
}
