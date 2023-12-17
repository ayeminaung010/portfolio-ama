import { Typography } from "@mui/material";
import React from "react";

const Title = ({title}) => {
  return (
    <Typography variant="h4" textAlign={"center"} mt={2} fontWeight={"bold"}>
      <span className=" text-gold">&lt;</span>
      {" "}
      {title}
      {" "}
      <span className=" text-gold">&gt;</span>
    </Typography>
  );
};

export default Title;
