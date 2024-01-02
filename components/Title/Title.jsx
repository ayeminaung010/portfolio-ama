import { Typography } from "@mui/material";
import { Cabin } from "next/font/google";

const cabin = Cabin({
  // weight: ["400", "500", "600", "800"],
  style: ["normal"],
  subsets: ["latin"],
  display: "swap",
});
console.log(cabin);

const Title = ({title}) => {
  return (
    <Typography variant="h4" className={`${cabin.className}`} textAlign={"center"} mt={2} fontWeight={"bold"}>
      <span className=" text-gold">&lt;</span>
      {" "}
      {title}
      {" "}
      <span className=" text-gold">&gt;</span>
    </Typography>
  );
};

export default Title;
