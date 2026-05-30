"use client";
import Link from "next/link";
import Image from "next/image";
import classes from "./page.module.css";
import ImageSlideshow from "@/components/images/images-slideshow";
import { Trans, useTranslation } from "react-i18next";
import "../i18n/i18n";
import burgerImg from "@/assets/burger.jpg";
import pizzaImg from "@/assets/pizza.jpg";
import curryImg from "@/assets/curry.jpg";
import dumplingsImg from "@/assets/dumplings.jpg";

const featuredCards = [
  {
    id: 1,
    image: burgerImg,
    alt: "Smoky BBQ Ribs",
    titleKey: "home.featured.card1.title",
    descKey: "home.featured.card1.desc",
  },
  {
    id: 2,
    image: pizzaImg,
    alt: "Lemon Herb Salmon",
    titleKey: "home.featured.card2.title",
    descKey: "home.featured.card2.desc",
  },
  {
    id: 3,
    image: curryImg,
    alt: "Spicy Chickpea Stew",
    titleKey: "home.featured.card3.title",
    descKey: "home.featured.card3.desc",
  },
  {
    id: 4,
    image: dumplingsImg,
    alt: "Mango Coconut Rice",
    titleKey: "home.featured.card4.title",
    descKey: "home.featured.card4.desc",
  },
];

const highlightCards = [
  {
    titleKey: "home.highlights.card1.title",
    descKey: "home.highlights.card1.desc",
  },
  {
    titleKey: "home.highlights.card2.title",
    descKey: "home.highlights.card2.desc",
  },
  {
    titleKey: "home.highlights.card3.title",
    descKey: "home.highlights.card3.desc",
  },
];

export default function Home() {
  const { t } = useTranslation();
  return (
    <>
      <header className={classes.header}>
        <div className={classes.slideshow}>
          <ImageSlideshow />
        </div>
        <div>
          <div className={classes.hero}>
            <Trans
              i18nKey="hero_heading"
              values={{ channel: "Next Level Food" }}
              components={{ 1: <b /> }}
            />
            <p>{t("home.hero.subtitle")}</p>
          </div>
          <div className={classes.cta}>
            <Link href="/community">{t("home.cta.community")}</Link>
            <Link href="/meals">{t("home.cta.meals")}</Link>
          </div>
        </div>
      </header>
      <main>
        <section className={classes.featured}>
          <h2>{t("home.featured.title")}</h2>
          <p className={classes.featuredSubtitle}>{t("home.featured.subtitle")}</p>
          <div className={classes.featuredGrid}>
            {featuredCards.map((card) => (
              <article key={card.id} className={classes.featuredCard}>
                <div className={classes.featuredImg}>
                  <Image src={card.image} alt={card.alt} fill className={classes.featuredImage} />
                </div>
                <h3>{t(card.titleKey)}</h3>
                <p>{t(card.descKey)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={classes.highlights}>
          <h2>{t("home.highlights.title")}</h2>
          <p className={classes.featuredSubtitle}>{t("home.highlights.subtitle")}</p>
          <div className={classes.highlightsGrid}>
            {highlightCards.map((card, index) => (
              <article key={index} className={classes.highlightCard}>
                <h3>{t(card.titleKey)}</h3>
                <p>{t(card.descKey)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={classes.section}>
          <h2>{t("description1.line1")}</h2>
          <p>{t("description1.line2")}</p>
          <p>{t("description1.line3")}</p>
        </section>

        <section className={classes.section}>
          <h2>{t("description2.line4")}</h2>
          <p>{t("description2.line5")}</p>
          <p>{t("description2.line6")}</p>
        </section>
      </main>
    </>
  );
}
