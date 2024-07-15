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
      <div className="mt-5 container ">
        <PageTransitionProvider>
          <ExpCard
            companyName="Tech Solutions Inc."
            positionName="Senior Software Engineer"
            duration="Jan 2020 - Present"
            location="New York, NY"
            responsibilities="Developed and maintained web applications using React and Node.js. Led a team of 5 developers to successfully deliver projects on time and within budget."
            projectName="Inventory Management System"
          />
        </PageTransitionProvider>
      </div>
    </Stack>
  );
};

export default Index;
