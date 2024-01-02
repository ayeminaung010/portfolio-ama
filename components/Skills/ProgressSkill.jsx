import { Grid, LinearProgress, Typography } from "@mui/material";
import Image from "next/image";

const ProgressSkill = (props) => {
  const { skills } = props;
  return (
    <Grid container xs={{justify: "center"}}  spacing={2}>
      {skills?.map((skill, index) => (
        <Grid item xs={12} md={4} key={index}>
          <div className=" flex gap-3 items-center h-20 p-3  border-warning hover:shadow-lg dark:border-white border-2 rounded-md hover:border-gold max-w-md">
            <Image src={skill.image} width={40} height={40} alt={skill.name} />
            <div className="flex flex-col gap-2 w-[100%]">
              <Typography fontWeight={"600"}>{skill.name}</Typography>
              <LinearProgress
                variant="determinate"
                color="warning"
                value={skill.value}
              />
            </div>
          </div>
        </Grid>
      ))}
    </Grid>
  );
};

export default ProgressSkill;
