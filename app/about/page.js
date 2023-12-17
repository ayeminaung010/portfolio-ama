import About from "@/components/About/About";
import Title from "@/components/Title/Title";
import { Stack } from "@mui/material";

const Index = () => {
  return (
    <Stack>
      <Title title="About" />
      <About/>
    </Stack>
  );
};

export default Index;
