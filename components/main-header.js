'use client'
import Link from "next/link";
import logoImg from "@/assets/logo.png";
import Image from "next/image";
import classes from "./main-header.module.css";
import MainHeaderBackground from "./main-header-background";
import NavLink from "@/components/nav-link/navLink";
import LanguageSelector from "@/components/language_selector";
import { usePathname } from "next/navigation";
export default function MainHeader(){
  const path = usePathname();
  return (
  <>
  <MainHeaderBackground></MainHeaderBackground>
    <header className={classes.header}>
    <Link href="/" className={classes.logo}>
    <Image src={logoImg} alt="food on plate"  priority />Next level food
    </Link>

    <div className={classes.right}>
      <nav className={classes.nav}>
        <ul>
          <li>
            <NavLink href = "/meals">Browse Meals</NavLink>
          </li>
          <li>
            <NavLink href = "/community">Foodies Community</NavLink>
          </li>
        </ul>
      </nav>
      <LanguageSelector />
    </div>
  </header>
  </>
  )
}