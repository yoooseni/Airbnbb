// ds-page-plan: docs/plans/pages/StayBookingSite.md 0b2ff93625a589ae6f78bcba336bd827d35f7d5a02d932379df41d5807880361
import { HeroBanner } from "@/components/HeroBanner";
import { IconButton } from "@/components/IconButton";
import { Link } from "@/components/Link";
import { ReservationCard } from "@/components/ReservationCard";
import { SiteFooter } from "@/components/SiteFooter";
import { StayCard } from "@/components/StayCard";
import { Text } from "@/components/Text";
import { useState } from "react";
import "./HomePage.css";

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState("Hotels");
  const filters = ["Hotels", "Motel", "Guesthouse", "Resort"];

  return (
    <main className="page-Home">
      <section className="page-Home__header" data-section="header">
        <IconButton key="header-logo" label={"Home"} variant={"ghost"}>
          <img src="/airbnb-logo.svg" alt="Airbnb" style={{ width: "102px", height: "32px" }} />
        </IconButton>
        <Link key="header-become-host" href={"/"}>{"Become a Host"}</Link>
        <IconButton key="header-globe" label={"Change language"} variant={"ghost"}></IconButton>
        <IconButton key="header-menu" label={"Menu"} variant={"ghost"}></IconButton>
      </section>

      <section className="page-Home__hero" data-section="hero">
        <HeroBanner
          key="hero-banner"
          title={"Start Your Trip with Airbnb"}
          backgroundImage={"https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80"}
          categoryItems={[{"id":"all","label":"All","iconSrc":"/service-tab-all.svg"},{"id":"homes","label":"Homes","iconSrc":"/service-tab-homes.svg"},{"id":"hotels","label":"Hotels","iconSrc":"/service-tab-hotels.svg"},{"id":"experiences","label":"Experiences","iconSrc":"/service-tab-experiences.svg"},{"id":"services","label":"Services"}]}
          defaultCategory={"all"}
        />
      </section>

      <section className="page-Home__reservations-grid" data-section="reservations-grid">
        <ReservationCard key="reservation-card-1" title={"tiny house, tiny farm"} status={"CANCELED"} reservationCode={"XMPQKAPZ6D"} thumbnailSrc={"https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=400&q=80"} />
        <ReservationCard key="reservation-card-2" title={"tiny house, tiny farm"} status={"CANCELED"} reservationCode={"XMPQKAPZ6D"} thumbnailSrc={"https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=400&q=80"} />
        <ReservationCard key="reservation-card-3" title={"tiny house, tiny farm"} status={"CANCELED"} reservationCode={"XMPQKAPZ6D"} thumbnailSrc={"https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=400&q=80"} />
        <ReservationCard key="reservation-card-4" title={"tiny house, tiny farm"} status={"CANCELED"} reservationCode={"XMPQKAPZ6D"} thumbnailSrc={"https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=400&q=80"} />
      </section>

      <section className="page-Home__stay-seoul" data-section="stay-seoul">
        <Text key="stay-seoul-title">{"Stay in Seoul"}</Text>
      </section>

      <section className="page-Home__stay-seoul-grid" data-section="stay-seoul-grid">
        <StayCard key="stay-card-1" city={"Groveland, California"} rating={"4.91"} location={"Yosemite National Park"} dates={"Oct 23 – 28"} pricePerNight={"$289"} imageSrc={"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80"} />
        <StayCard key="stay-card-2" city={"Groveland, California"} rating={"4.91"} location={"Yosemite National Park"} dates={"Oct 23 – 28"} pricePerNight={"$289"} imageSrc={"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80"} />
        <StayCard key="stay-card-3" city={"Groveland, California"} rating={"4.91"} location={"Yosemite National Park"} dates={"Oct 23 – 28"} pricePerNight={"$289"} imageSrc={"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80"} />
        <StayCard key="stay-card-4" city={"Groveland, California"} rating={"4.91"} location={"Yosemite National Park"} dates={"Oct 23 – 28"} pricePerNight={"$289"} imageSrc={"https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80"} />
        <StayCard key="stay-card-5" city={"Groveland, California"} rating={"4.91"} location={"Yosemite National Park"} dates={"Oct 23 – 28"} pricePerNight={"$289"} imageSrc={"https://images.unsplash.com/photo-1560185008-b033196758ee?w=600&q=80"} />
        <StayCard key="stay-card-6" city={"Groveland, California"} rating={"4.91"} location={"Yosemite National Park"} dates={"Oct 23 – 28"} pricePerNight={"$289"} imageSrc={"https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=600&q=80"} />
        <StayCard key="stay-card-7" city={"Groveland, California"} rating={"4.91"} location={"Yosemite National Park"} dates={"Oct 23 – 28"} pricePerNight={"$289"} imageSrc={"https://images.unsplash.com/photo-1560185007-c53644e547c4?w=600&q=80"} />
        <StayCard key="stay-card-8" city={"Groveland, California"} rating={"4.91"} location={"Yosemite National Park"} dates={"Oct 23 – 28"} pricePerNight={"$289"} imageSrc={"https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=600&q=80"} />
        <StayCard key="stay-card-9" city={"Groveland, California"} rating={"4.91"} location={"Yosemite National Park"} dates={"Oct 23 – 28"} pricePerNight={"$289"} imageSrc={"https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80"} />
        <StayCard key="stay-card-10" city={"Groveland, California"} rating={"4.91"} location={"Yosemite National Park"} dates={"Oct 23 – 28"} pricePerNight={"$289"} imageSrc={"https://images.unsplash.com/photo-1560185007-c53644e547c4?w=600&q=80"} />
        <StayCard key="stay-card-11" city={"Groveland, California"} rating={"4.91"} location={"Yosemite National Park"} dates={"Oct 23 – 28"} pricePerNight={"$289"} imageSrc={"https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80"} />
        <StayCard key="stay-card-12" city={"Groveland, California"} rating={"4.91"} location={"Yosemite National Park"} dates={"Oct 23 – 28"} pricePerNight={"$289"} imageSrc={"https://images.unsplash.com/photo-1560185007-c53644e547c4?w=600&q=80"} />
      </section>

      <section className="page-Home__footer" data-section="footer">
        <SiteFooter key="site-footer" />
      </section>
    </main>
  );
}
