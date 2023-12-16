import ProjectCard from "@/components/Projects/ProjectCard";
import Title from "@/components/Title/Title";
import { Stack } from "@mui/material";

const Index = () => {
  return (
    <Stack>
      <Title title="Projects" />
      <div className=" container mx-auto mt-6">
        <ProjectCard />
      </div>
    </Stack>
  );
};

export default Index;
