import Image from "next/image";
import Navigation from "@/components/navigation/page";
import Landing from "@/components/Landing/page";
import Footer from "@/components/footer/page";

export default function Home() {

  return (
      <Navigation>
        <Landing />
          <Footer />
      </Navigation>
  )
}
