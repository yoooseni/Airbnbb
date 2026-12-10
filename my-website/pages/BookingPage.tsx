// ds-page-plan: docs/plans/pages/StayBookingSite.md d5eaf64ef22f11cc74bd0336a25e0a97b32dec8212beb068d891977c0607d102
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { IconButton } from "@/components/IconButton";
import { Link } from "@/components/Link";
import { RadioButton } from "@/components/RadioButton";
import { SiteFooter } from "@/components/SiteFooter";
import { Text } from "@/components/Text";
import "./BookingPage.css";

export default function BookingPage() {
  return (
    <main className="page-Booking">
      <section className="page-Booking__header" data-section="header">
        <IconButton key="header-logo" label={"Home"} variant={"ghost"}>
          <img src="/airbnb-logo.svg" alt="Airbnb" style={{ width: "102px", height: "32px" }} />
        </IconButton>
        <Link key="header-become-host" href={"/"}>{"Become a Host"}</Link>
        <IconButton key="header-globe" label={"Change language"} variant={"ghost"}></IconButton>
        <IconButton key="header-menu" label={"Menu"} variant={"ghost"}></IconButton>
      </section>

      <section className="page-Booking__title-row" data-section="title-row">
        <Link key="back-btn" href={"/listing"}>{"←"}</Link>
        <Text key="booking-title">{"Confirm and pay"}</Text>
      </section>

      <section className="page-Booking__step1" data-section="step1">
        <Text key="step1-title">{"1. Choose when to pay"}</Text>
        <RadioButton key="radio-pay-now" orientation={"horizontal"} items={[{"value":"pay-now","label":"Pay £340.91 now"}]} />
        <RadioButton key="radio-pay-later" orientation={"horizontal"} items={[{"value":"pay-later","label":"Pay £0 now"}]} />
        <RadioButton key="radio-klarna" orientation={"horizontal"} items={[{"value":"klarna","label":"Pay in 3 payments with Klarna"}]} />
        <Button key="next-btn" variant={"primary"} size={"s"}>{"Next"}</Button>
      </section>

      <section className="page-Booking__step2" data-section="step2">
        <Text key="step2-title">{"2. Add a payment method"}</Text>
      </section>

      <section className="page-Booking__step3" data-section="step3">
        <Text key="step3-title">{"3. Review your reservation"}</Text>
      </section>

      <section className="page-Booking__summary" data-section="summary">
        <Card key="summary-card" cardType={"default"} propertyName={"STAY 2572"} rating={"4.98"} reviewCount={"487"} lineItems={[{"label":"2 nights x £170.46","amount":"£340.91"}]} totalLabel={"Total GBP"} totalAmount={"£340.91"} />
      </section>

      <section className="page-Booking__notice" data-section="notice">
        <Text key="notice-text">{"Rare find! This place is usually booked"}</Text>
      </section>

      <section className="page-Booking__footer" data-section="footer">
        <SiteFooter key="site-footer" />
      </section>
    </main>
  );
}
