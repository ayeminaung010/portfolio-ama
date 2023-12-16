import { Button, CardMedia, Stack, Typography } from "@mui/material";
import Image from "next/image";

const ProjectCard = () => {
  return (
    <Stack className=" max-w-[350px] overflow-hidden  ">
      {/* <Stack style={{ width: "auto", height: "200px" }}>
        <Image
          src="/images/cat_photo.jpg"
          width={500}
          height={300}
          alt="card image"
        />
      </Stack>

      <Stack className="px-10 py-10">
        <Stack>
          <Typography variant="h6" textAlign={"center"}>
            Card Title
          </Typography>
        </Stack>
        <ul className=" list-disc">
          <li>Aches & Pains</li>
        </ul>
      </Stack> */}
      <div class="max-w-sm rounded overflow-hidden shadow-lg ">
        <Image  width={500}
        height={200}  src="/images/cat_photo.jpg" alt="Sunset in the mountains"/>
        <div class="px-6 py-4">
          <div class="font-bold text-xl mb-2">The Coldest Sunset</div>
          <p class="text-gray-700 text-base">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quia, nulla! Maiores et perferendis eaque, exercitationem praesentium nihil.
          </p>
        </div>
        <div class="px-6 pt-4 pb-2 flex gap-4 justify-between flex-wrap">
          <Button variant="outlined" color="primary" >GitHub</Button>
          <Button variant="outlined" >Live</Button>
        </div>
      </div>
    </Stack>
  );
};

export default ProjectCard;
