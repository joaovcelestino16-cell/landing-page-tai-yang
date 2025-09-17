import { RedirectToast } from "@/components/payments/redirect-toast"
import { Footer } from "./_components/footer"
import { HeaderWrapper } from "./_components/header-wrapper"
import { ScrollIndicator } from "./_components/scroll-indicator"
import { SiteBanner } from "./_components/site-banner"
import { StickyCTA } from "./_components/sticky-cta"
import { Poppins } from "next/font/google"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
})

export default async function MarketingLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <div className={poppins.variable}>
      <SiteBanner />
      <HeaderWrapper />
      {children}
      <Footer />
      <StickyCTA />
      <ScrollIndicator />
      <RedirectToast />
    </div>
  )
}
