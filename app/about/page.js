import About from "@/components/About/About";
import Title from "@/components/Title/Title";
import { Stack } from "@mui/material";
import PageTransitionProvider from "../PageTransitionProvider";

export const metadata = {
  title: "About | Aye Min Aung",
  description:
    "I am 21 years old.Self Motivated / Learning strong foundatinon .. also a fast learner ",
};

const Index = () => {
  return (
    <Stack>
      <Title title="About" />
      <PageTransitionProvider>
        <About/>
      </PageTransitionProvider>
    </Stack>
  );
};

export default Index;
