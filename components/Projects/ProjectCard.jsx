import GitHubIcon from "@mui/icons-material/GitHub";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { Button, Grid, Stack } from "@mui/material";
import Image from "next/image";

const ProjectCard = ({ project, totalProjects }) => {
  return (
    <div className="max-w-sm w-9/12 rounded overflow-hidden shadow-md hover:shadow-gold  hover:shadow-sm">
      <div className="relative h-48  overflow-hidden">
        <Image
          src={project?.image}
          alt="Sunset in the mountains"
          layout="fill"
          objectFit="cover"
          className="duration-500 ease-in-out   hover:scale-110"
        />
      </div>
      <div className=" flex flex-col h-[60%] py-3 justify-between gap-5">
        <div className="px-6 py-4">
          <div className="font-bold text-xl mb-2">{project?.title}</div>
          <p className="text-gray-700 text-base">{project?.description}</p>
        </div>
        <Stack height={25}>
          <Grid container spacing={3} px={6} gap={2} justifyContent={"start"}>
            {project?.tech_stack?.map((tag, index) => (
              <div
                key={index}
                class="inline-flex items-center rounded-full border border-gold hover:border-black px-2.5 py-0.5 w-fit text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground hover:bg-gold hover:text-white cursor-pointer dark:hover:bg-gray-800/50"
              >
                {tag}
              </div>
            ))}
          </Grid>
        </Stack>
        <div className="px-6  pb-2 mt-auto flex gap-4 justify-between flex-wrap">
          <Button
            href={project?.github_link}
            variant="outlined"
            color="warning"
            target="_blank"
            endIcon={<GitHubIcon />}
          >
            Code
          </Button>
          {project?.demo_link && (
            <Button
              href={project?.demo_link}
              variant="contained"
              color="warning"
              target="_blank"
              endIcon={<VisibilityIcon />}
            >
              Demo
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
