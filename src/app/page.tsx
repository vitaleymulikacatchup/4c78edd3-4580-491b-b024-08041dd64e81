"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TagMediaSplitAbout from '@/components/sections/about/TagMediaSplitAbout';
import TestimonialCardNine from '@/components/sections/testimonial/TestimonialCardNine';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import { Heart, Calendar } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="large"
      sizing="largeSizeMediumTitles"
      background="dotGrid"
      cardStyle="elevated-accent-light"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="minimal"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Nyam-Kus"
          navItems={[
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "reviews" },
            { name: "Contact", id: "contact" },
            { name: "Reserve", id: "reserve" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCarouselLogo
          logoText="NYAM-KUS"
          description="Experience authentic flavors crafted with passion. From traditional recipes to innovative creations."
          buttons={[
            { text: "Explore Menu", href: "menu" },
            { text: "Reserve Table", href: "reserve" }
          ]}
          slides={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765462802400-b3t0x0f5.jpg",
              imageAlt: "Gourmet plated dish"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765462803314-814hrko3.jpg",
              imageAlt: "Fine dining meal"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765462804003-fe7mbsqh.jpg",
              imageAlt: "Appetizer presentation"
            }
          ]}
          autoplayDelay={4000}
          showDimOverlay={true}
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardOne
          title="Featured Dishes"
          description="Discover our most loved creations that keep guests coming back"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          products={[
            {
              id: "1",
              name: "Wood-Fired Pizza",
              price: "$18",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765462804906-bykp6nhd.jpg",
              imageAlt: "Wood-fired pizza with toppings"
            },
            {
              id: "2",
              name: "Handmade Pasta",
              price: "$22",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765462805702-4omsik49.jpg",
              imageAlt: "Fresh pasta with sauce"
            },
            {
              id: "3",
              name: "Seasonal Salad",
              price: "$16",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765462806365-5cpaccfb.jpg",
              imageAlt: "Fresh garden salad"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          containerStyle="default"
        />
      </div>

      <div id="about" data-section="about">
        <TagMediaSplitAbout
          variant="card"
          title="Our Story"
          description="Nyam-Kus brings together culinary tradition and modern innovation. Since opening, we have been dedicated to serving the finest quality dishes made with locally sourced ingredients."
          tag="Our Restaurant"
          textboxLayout="default"
          contentTag="PASSION"
          contentTagIcon={Heart}
          contentTitle="Crafted with Love"
          contentDescription="Every dish tells a story. Our chefs work tirelessly to create memorable dining experiences that celebrate flavor, technique, and hospitality. From morning prep to evening service, quality is our commitment."
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765462807338-5ytpunzk.jpg"
          imageAlt="Nyam-Kus restaurant interior"
          imagePosition="right"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="reviews" data-section="reviews">
        <TestimonialCardNine
          variant="card"
          title="What Our Guests Say"
          description="Real experiences from people who have dined with us"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          testimonials={[
            {
              id: "1",
              quote: "The food is absolutely incredible. Every bite was perfection. I brought my family back three times in one month!",
              name: "Sarah Johnson",
              role: "Food Enthusiast",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765462809338-3uaqa3s8.jpg",
              imageAlt: "Sarah Johnson"
            },
            {
              id: "2",
              quote: "Best dining experience I have had in years. The service was impeccable and the flavors were unforgettable.",
              name: "Michael Chen",
              role: "Restaurant Critic",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765462810356-ojcu21vc.jpg",
              imageAlt: "Michael Chen"
            },
            {
              id: "3",
              quote: "We celebrated our anniversary here and it was the perfect evening. Everything was exceptional!",
              name: "Emily Rodriguez",
              role: "Customer",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765462811057-b6a9mkz8.jpg",
              imageAlt: "Emily Rodriguez"
            },
            {
              id: "4",
              quote: "The ambiance, the food, the staff - everything is perfect. I recommend Nyam-Kus to everyone I know.",
              name: "David Thompson",
              role: "Regular Guest",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765462811931-ywtsk66w.jpg",
              imageAlt: "David Thompson"
            }
          ]}
        />
      </div>

      <div id="reserve" data-section="reserve">
        <ContactSplit
          tag="Reserve"
          title="Book Your Table"
          description="Join us for an unforgettable dining experience. Reserve your spot and let us create a memorable meal for you."
          useInvertedBackground="noInvert"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765462808279-kd5mlis3.jpg"
          imageAlt="Restaurant dining ambiance"
          mediaPosition="right"
          inputPlaceholder="Enter your email"
          buttonText="Get Reservations"
          termsText="We will contact you within 24 hours to confirm your reservation."
          tagIcon={Calendar}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_34yEatLQt6B9A82mZgfqKsKaLO9/uploaded-1765462808279-kd5mlis3.jpg"
          imageAlt="Nyam-Kus restaurant footer"
          logoText="Nyam-Kus"
          copyrightText="© 2025 Nyam-Kus Restaurant. All rights reserved."
          columns={[
            {
              title: "Hours",
              items: [
                { label: "Monday - Thursday: 11am - 10pm" },
                { label: "Friday - Saturday: 11am - 11pm" },
                { label: "Sunday: 12pm - 9pm" }
              ]
            },
            {
              title: "Contact",
              items: [
                { label: "Phone: (555) 123-4567" },
                { label: "Email: hello@nyam-kus.com" },
                { label: "Location: Downtown District" }
              ]
            },
            {
              title: "Follow Us",
              items: [
                { label: "Instagram" },
                { label: "Facebook" },
                { label: "Twitter" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}