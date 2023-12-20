import ProjectCard from "@/components/Projects/ProjectCard";
import Title from "@/components/Title/Title";
import { projects } from "@/lib/data";
import { Stack } from "@mui/material";

export const metadata = {
  title: "Projects Experience | Aye Min Aung",
  description:
    "That's my own projects and also studied from classes .Future i'll created more than now..",
};

const Index = () => {
  return (
    <Stack>
      <Title title="Projects" />
      <div className=" container mx-auto mt-6">
        <Stack display={'flex'} flexDirection={'row'} gap={5}  flexWrap={'wrap'} justifyContent={'center'}>
        {
            projects?.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          }
        </Stack>
      </div>
    </Stack>
  );
};

export default Index;
