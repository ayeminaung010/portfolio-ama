import Header from "@/components/Header/Header";
import { Fira_Sans } from "next/font/google";
import Head from "next/head";
import Provider from "./Provider";
import "./globals.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const firaSans = Fira_Sans({
  weight: ["400", "500", "600", "800"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Personal Portfolio | Aye Min Aung",
  description:
    "I am a junior fontend/backend developer and some remote job experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${firaSans.className} dark scroll-smooth`}>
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
          {children}
        </Provider>
      </body>
    </html>
  );
}
