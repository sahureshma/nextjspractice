import { Poppins } from "next/font/google";
import "./globals.css";
import Nav from "@/component/Nav";
import Footer from "@/component/Footer";

const poppins = Poppins({
 
  subsets: ["latin"],
  weight:["200","400"]
});


export const metadata = {
  title: "Travel website",
  description: "visit this website best guide website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
     <body
className={`${poppins.className} w-screen h-screen bg-gradient-to-r from-blue-400 to-purple-300`}
>
        <Nav/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
