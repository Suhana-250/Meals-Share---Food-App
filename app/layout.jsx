import './globals.css';
import MainHeader from "@/components/main-header"
import MainHeaderBackground from "@/components/main-header-background";
import LanguageSelector from "../components/language_selector";
export const metadata = {
  title: 'NextLevel Food',
  description: 'Delicious meals, shared by a food-loving community.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <MainHeaderBackground></MainHeaderBackground>
        <MainHeader></MainHeader>
        <LanguageSelector/>
        {children}
      </body>
    </html>
  );
}
