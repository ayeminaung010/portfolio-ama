import About from "@/components/About/About";
import Title from "@/components/Title/Title";
import { Stack } from "@mui/material";

export const metadata = {
  title: "About | Aye Min Aung",
  description:
    "I am 21 years old.Self Motivated / Learning strong foundatinon .. also a fast learner ",
};

const Index = () => {
  return (
    <Stack>
      <Title title="About" />
      <About/>
    </Stack>
  );
};

export default Index;
