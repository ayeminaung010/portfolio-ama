import { Grid, Typography } from "@mui/material";
import Image from "next/image";

const About = () => {
  return (
    <div className="container">
      <Grid container spacing={2} mt={5}>
        <Grid item xs={12}>
          <Typography variant="p">
          I am a self-motivated frontend web developer. I am flexible and always eager to learn new technologies .
          I am a quick learner and collaborate closely with clients to create efficient, scalable, and user-friendly solutions that solve real-world problems.
          I have a strong background in HTML, CSS, JavaScript, and React. I am also proficient in Git, GitHub, and other project management tools.
          I am passionate about web development and I am always looking for new challenges. I am confident that I can make a positive contribution to any team and I am excited to see what the future holds for me.
          </Typography>
        </Grid>
        <Grid
          container
          item
          xs={12}
          justifyContent="center"
          alignItems="center"
        >
          <Image
            src="/svg/computer.svg"
            width={350}
            height={200}
            alt="profile image"
          />
        </Grid>
      </Grid>
    </div>
  );
};

export default About;
