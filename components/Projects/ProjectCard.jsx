import { Badge, Button, Grid, Stack } from "@mui/material";
import Image from "next/image";

const ProjectCard = () => {
  return (
    <div className="max-w-sm rounded overflow-hidden shadow-md hover:shadow-gold  hover:shadow-sm">
      <div className="relative h-48 overflow-hidden">
        <Image
          src="/images/cat_photo.jpg"
          alt="Sunset in the mountains"
          layout="fill"
          objectFit="cover"
          className="duration-500 ease-in-out   hover:scale-110"
        />
      </div>
      <div className=" py-3">
        <div className="px-6 py-4">
          <div className="font-bold text-xl mb-2">The Coldest Sunset</div>
          <p className="text-gray-700 text-base">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Voluptatibus quia, nulla! Maiores et perferendis eaque,
            exercitationem praesentium nihil.
          </p>
        </div>
        <Grid container spacing={3} px={6} justifyContent={"start"}>
          <Grid item xs={3}>
            <Badge color="warning" badgeContent="React" />
          </Grid>
          <Grid item xs={3}>
            <Badge color="warning" badgeContent="Next.js" />
          </Grid>
          <Grid item xs={3}>
            <Badge color="warning" badgeContent="Tailwind" />
          </Grid>
        </Grid>
        <div className="px-6 pt-4 pb-2 flex gap-4 justify-between flex-wrap">
          <Button
            href="http://www.google.com"
            variant="outlined"
            color="warning"
          >
            Code
          </Button>
          <Button
            href="http://www.google.com"
            variant="outlined"
            color="warning"
          >
            Demo
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
