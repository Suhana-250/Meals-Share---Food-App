"use client";
import Link from "next/link";
import classes from "./page.module.css";
import ImageSlideshow from "@/components/images/images-slideshow"
import { Trans, useTranslation } from "react-i18next";
import "../i18n/i18n";
export default function Home() {
  const {t} = useTranslation()
  return (
    <>
    <header className={classes.header}>
      <div className={classes.slideshow}>
        <ImageSlideshow></ImageSlideshow>
      </div>
      <div>
        <div className={classes.hero}>
          <Trans 
          i18nKey = "hero_heading"
          values = {{
            channel:"Next Level Food",
          }}
          components={{1:<b />}}
          />
          <p>Taste and share the food all over the world</p>
        </div>
        <div className={classes.cta}>
          <Link href="/community">Join the community</Link>
          <Link href="/meals">Explore meals</Link>
        </div>
      </div>
    </header>
    <main>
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
