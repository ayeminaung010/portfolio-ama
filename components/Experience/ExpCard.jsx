"use client";
import { Grid, Typography } from "@mui/material";
const ExpCard = ({
  companyName,
  positionName,
  duration,
  location,
  responsibilities,
  projectNames,
}) => {
  return (
    <Grid item xs={12} md={4} mt={2}>
      <div className=" flex flex-col gap-3  p-3  border-warning hover:shadow-lg dark:border-white border-2 rounded-md hover:border-gold ">
        <div className="flex justify-between">
          <div className="flex flex-col gap-2 w-[100%]">
            <Typography fontWeight={"600"} variant={"h5"}>{companyName}</Typography>
            <Typography variant="span" fontSize={14}>
              {duration}
            </Typography>
          </div>
          <div className="">
          <Typography variant="span" fontSize={15}>
              {location}
            </Typography>
          </div>
        </div>
        <div className="">
          <p>{responsibilities}</p>
        </div>
        <div className="flex  gap-3">
          {
            projectNames?.map((project,index) => (
              <div className=" badge " key={index}>
              <Typography variant="em">{project}</Typography>
            </div>
            ))
          }
        </div>
      </div>
    </Grid>
  );
};

export default ExpCard;
