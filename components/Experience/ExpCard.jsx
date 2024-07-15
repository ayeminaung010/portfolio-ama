"use client";
import { Grid, Typography } from "@mui/material";
const ExpCard = ({ companyName }) => {
  return (
    <Grid item xs={12} md={4} key={index}>
      {/* <div className=" flex gap-3 items-center h-20 p-3  border-warning hover:shadow-lg dark:border-white border-2 rounded-md hover:border-gold max-w-md">
        <div className="flex flex-col gap-2 w-[100%]">
          <Typography fontWeight={"600"}>{companyName}</Typography>
        </div>
      </div> */}
    </Grid>
  );
};

export default ExpCard;
