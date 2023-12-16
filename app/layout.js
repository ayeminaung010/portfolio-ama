import Header from "@/components/Header/Header";
import { Fira_Sans } from "next/font/google";
import Head from "next/head";
import Provider from "./Provider";
import "./globals.css";

const firaSans = Fira_Sans({
  weight: ["400", "500", "600", "800"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Personal Portfolio | Aye Min Aung",
  description:
    "I am a junior web developer with 4 months and some remote job experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${firaSans.className} dark`}>
      <Head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/icon?family=Material+Icons"
        />
      </Head>
      <body className={` bg-gray-50 text-gray-950 relative container-md`}>
        {/* <div className="bg-[#fbe2e3] absolute top-[-6rem] -z-10 right-[11rem] h-[31.25rem] w-[31.25rem] rounded-full blur-[10rem] sm:w-[68.75rem] dark:bg-[#946263]"></div>
        <div className="bg-[#dbd7fb] absolute top-[-1rem] -z-10 left-[-35rem] h-[31.25rem] w-[50rem] rounded-full blur-[10rem] sm:w-[68.75rem] md:left-[-33rem] lg:left-[-28rem] xl:left-[-15rem] 2xl:left-[-5rem] dark:bg-[#676394]"></div> */}

        <Provider>
          <Header />
          {children}
        </Provider>
      </body>
    </html>
  );
}
