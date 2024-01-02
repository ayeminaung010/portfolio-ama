import ExpCard from "@/components/Experience/ExpCard";
import Title from "@/components/Title/Title";
import { Stack } from "@mui/material";
import PageTransitionProvider from "../PageTransitionProvider";

export const metadata = {
  title: "Professional Experience | Aye Min Aung",
  description:
    "Currently, I have no much experiences but i have some own project exp and i am always learning new something ..",
};

const Index = () => {
  return (
    <Stack>
      <Title title="Experience" />
      <div className="mt-5 ">
        <PageTransitionProvider>
          <ExpCard />
        </PageTransitionProvider>
      </div>
    </Stack>
  );
};

export default Index;
