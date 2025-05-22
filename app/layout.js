import Header from "@/components/Header/Header";
import { Analytics } from '@vercel/analytics/react';
import { Fira_Sans, Space_Grotesk } from "next/font/google";
import Head from "next/head";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./globals.css";
import PageTransitionProvider from "./PageTransitionProvider";
import Provider from "./Provider";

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
    "I am a junior frontend/backend developer and have some remote job experiences.",
  twitter: {
    card: "summary_large_image",
    site: "@AYEMINA80585804",
    creator: "@AYEMINA80585804",
    title: "Personal Portfolio | Aye Min Aung",
    description: "I am a junior frontend/backend developer and have some remote job experiences.",
    image: "/images/seo/seo_img.jpg",
  },
  facebook: {
    card: "summary_large_image",
    site: "@ama.yasuo",
    creator: "@ama.yasuo",
    title: "Personal Portfolio | Aye Min Aung",
    description: "I am a junior frontend/backend developer and have some remote job experiences.",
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

// Footer component
function Footer() {
  return (
    <footer className="mt-auto py-8 px-4 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              © {new Date().getFullYear()} Aye Min Aung. All rights reserved.
            </p>
          </div>
          <div className="flex space-x-4">
            <a 
              href="#" 
              className="text-gray-600 hover:text-amber-500 dark:text-gray-400 dark:hover:text-amber-400 transition-colors"
            >
              Terms
            </a>
            <a 
              href="#" 
              className="text-gray-600 hover:text-amber-500 dark:text-gray-400 dark:hover:text-amber-400 transition-colors"
            >
              Privacy
            </a>
            <a 
              href="#contact" 
              className="text-gray-600 hover:text-amber-500 dark:text-gray-400 dark:hover:text-amber-400 transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${SpaceGrotesk.className} dark scroll-smooth`}>
      <Head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/icon?family=Material+Icons"
        />
      </Head>
      <body className="bg-gray-50 dark:bg-gray-900 text-gray-950 dark:text-gray-50 min-h-screen flex flex-col pt-20">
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
            theme="colored"
          />
          <Header />
          <main className="container mx-auto px-4 sm:px-6 lg:px-8 flex-grow">
            <PageTransitionProvider>
              {children}
            </PageTransitionProvider>
          </main>
          <Footer />
        </Provider>
        <Analytics />
      </body>
    </html>
  );
}
