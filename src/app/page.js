import Image from "next/image";
import Navigation from "@/components/navigation/page";
import Landing from "@/components/Landing/page";
import Footer from "@/components/footer/page";
import AboutPage from "@/components/about/page";
import Contact from "@/components/contact/page";
import Reservation from "@/components/reservation/page";

export default function Home() {

  return (
      <Navigation>
        <Landing />
          <Reservation/>
          <AboutPage />
          <Contact/>
          <Footer />
      </Navigation>
  )
}
