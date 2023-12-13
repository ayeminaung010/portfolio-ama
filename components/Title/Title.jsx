import { Typography } from "@mui/material";
import React from "react";

const Title = ({title}) => {
  return (
    <Typography variant="h4" textAlign={"center"} mt={2} fontWeight={"bold"}>
      {title}
    </Typography>
  );
};

export default Title;
