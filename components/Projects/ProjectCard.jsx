import { Badge, Button, Grid } from "@mui/material";
import Image from "next/image";

const ProjectCard = ({project}) => {
  return (
    <div className="max-w-sm w-9/12 rounded overflow-hidden shadow-md hover:shadow-gold  hover:shadow-sm">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={project?.image}
          alt="Sunset in the mountains"
          layout="fill"
          objectFit="cover"
          className="duration-500 ease-in-out   hover:scale-110"
        />
      </div>
      <div className=" flex flex-col justify-between gap-5">
        <div className="px-6 py-4">
          <div className="font-bold text-xl mb-2">{project?.title}</div>
          <p className="text-gray-700 text-base">
            {project?.description}
          </p>
        </div>
        <Grid container spacing={3} px={6} justifyContent={"start"}>
          {
            project?.tech_stack?.map((tag,index)=>(
              <Grid item xs={3} key={index}>
                <Badge color="warning" badgeContent={tag} />
              </Grid>
            ))
          }
        </Grid>
        <div className="px-6  pb-2 flex gap-4 justify-between flex-wrap">
          <Button
            href={project?.github_link}
            variant="outlined"
            color="warning"
            target="_blank"
          >
            Code
          </Button>
          <Button
            href={project?.demo_link }
            variant="outlined"
            color="warning"
            target="_blank"
          >
            Demo
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
