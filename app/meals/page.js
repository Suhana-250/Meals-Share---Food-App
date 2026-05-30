"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import classes from "./page.module.css";

const mealCards = [
  {
    id: "meal1",
    titleKey: "meals.card1.title",
    descKey: "meals.card1.desc",
    tagKey: "meals.card1.tag",
  },
  {
    id: "meal2",
    titleKey: "meals.card2.title",
    descKey: "meals.card2.desc",
    tagKey: "meals.card2.tag",
  },
  {
    id: "meal3",
    titleKey: "meals.card3.title",
    descKey: "meals.card3.desc",
    tagKey: "meals.card3.tag",
  },
];

export default function MealsPage() {
  const { t } = useTranslation();

  return (
    <section className={classes.header}>
      <div className={classes.hero}>
        <p className={classes.label}>{t("meals.label")}</p>
        <h1>{t("meals.title")}</h1>
        <p>{t("meals.subtitle")}</p>
        <div className={classes.cta}>
          <Link href="/meals/share">{t("meals.shareButton")}</Link>
        </div>
      </div>

      <div className={classes.grid}>
        {mealCards.map((meal) => (
          <article key={meal.id} className={classes.card}>
            <div className={classes.cardHeader}>
              <span className={classes.tag}>{t(meal.tagKey)}</span>
              <h2>{t(meal.titleKey)}</h2>
            </div>
            <p>{t(meal.descKey)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}