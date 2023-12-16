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
          <Grid item xs={6}>
            <Typography variant="p">
              My name is Aye Min Aung. I am 21 years old. As a junior web
              developer with strong foundation in HTML, CSS, JavaScript, I am
              willing to work as a developer in order to gain experience and try
              my skills out in your company. I am currently learning Spring Boot
              and Next Js.I am motivated and eager to learn, and I believe that
              this is an excellent opportunity for me to make a positive
              contribution to your company.
            </Typography>
          </Grid>
          <Grid
            container
            item
            xs={6}
            justifyContent="center"
            alignItems="center"
          >
            <Image
              src="/images/cat_photo.jpg"
              width={350}
              height={200}
              alt="profile image"
            />
          </Grid>
        </Grid>
      </div>
    </Stack>
  );
};

export default Index;
