'use client';

import "../i18n/i18n";
import { useState,useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import classes from "./language_selector.module.css";

const languages = [
  { code: 'en', lang: 'English' },
  { code: 'fr', lang: 'French' },
  { code: 'hi', lang: 'Hindi' },
  { code: 'ar', lang: 'Arabic' }
];

export default function LanguageSelector() {
  const { i18n} = useTranslation();
  const [open, setOpen] = useState(false);

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    setOpen(false);
  };
  useEffect(()=>{
    console.log(document.body.dir)
    document.body.dir  = i18n.dir()
  },[i18n,i18n.language])
  return (
    <div className={classes["dropdown"]}>
      <button className={classes["dropdown-btn"]} onClick={() => setOpen(!open)}>
        {languages.find(l => l.code === i18n.language)?.lang}
        <span className={classes["arrow"]}>⌄</span>
      </button>

      {open && (
        <ul className={classes["dropdown-menu"]}>
          {languages.map(lang => (
            <li
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={classes["dropdown-item"]}
            >
              {lang.lang}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
