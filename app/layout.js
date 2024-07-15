import Header from "@/components/Header/Header";
import { Fira_Sans, Space_Grotesk } from "next/font/google";
import Head from "next/head";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Provider from "./Provider";
import "./globals.css";
import PageTransitionProvider from "./PageTransitionProvider";
import { Analytics } from '@vercel/analytics/react';

const firaSans = Fira_Sans({
  weight: ["400", "500", "600", "800"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const SpaceGrotesk = Space_Grotesk({
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap"
})

export const metadata = {
  title: "Personal Portfolio | Aye Min Aung",
  description:
    "I am a junior fontend/backend developer and have some remote job experiences.",
    //add twitter and facebook seo
    twitter: {
      card: "summary_large_image",
      site: "@AYEMINA80585804",
      creator: "@AYEMINA80585804",
      title: "Personal Portfolio | Aye Min Aung",
      description: "I am a junior fontend/backend developer and have some remote job experiences.",
      image: "/images/seo/seo_img.jpg",
    },
    facebook: {
      card: "summary_large_image",
      site: "@ama.yasuo",
      creator: "@ama.yasuo",
      title: "Personal Portfolio | Aye Min Aung",
      description: "I am a junior fontend/backend developer and have some remote job experiences.",
      image: "/images/seo/seo_img.jpg",
    },
    metadataBase: new URL('http://localhost:3000/'),
    canonical: {
      home: '/',
      about: '/about',
      skills: '/skills',
      education: '/education',
      experience: '/experience',
      projects: '/projects'
    },
    openGraph: {
      images: '/images/seo/seo_img.jpg',
    },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${SpaceGrotesk.className} dark scroll-smooth`}>
      <Head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/icon?family=Material+Icons"
        />
      </Head>
      {/* scrollbar tailwind css */}
      <body className={` bg-gray-50 text-gray-950 relative container-md scrollbar-thin scrollbar-thumb-black scrollbar-track-white`}>
        <Provider>
        <ToastContainer
          position="top-center"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          />
          <Header />
          <PageTransitionProvider>
            {children}
          </PageTransitionProvider>
        </Provider>
        <Analytics />
      </body>
    </html>
  );
}
