import Title from "@/components/Title/Title";
import { Grid, Stack, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";

const Index = () => {
  return (
    <Stack>
      <Title title="About" />
      <div className="container">
        <Grid container spacing={2} mt={10}>
          <Grid item xs={6} >
            <Typography variant="p">
              This is where you can describe about yourself. The more you
              describe about yourself, the better it is! Extra Information about
              you, like hobbies and your goals. Example Paragraph: I am
              passionate about my work. Because I love what I do, I have a
              steady source of motivation that drives me to do my best. In my
              last job, this passion led me to challenge myself daily and learn
              new skills that helped me to do better work. For example, I taught
              myself how to use Photoshop to improve the quality of our photos
              and graphics. I soon became the go-to person for any design needs.
            </Typography>
          </Grid>
          <Grid container item xs={6}  justifyContent="center" alignItems="center">
            <Image src="/images/cat_photo.jpg" width={350} height={200} alt="profile image" />
          </Grid>

        </Grid>
      </div>
    </Stack>
  );
};

export default Index;
