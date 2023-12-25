"use client"
import Typing from "@/components/Typing/Typing";
import { socialLinks } from "@/lib/data";
import DownloadIcon from "@mui/icons-material/Download";
import { Button, IconButton, Stack, Tooltip, Typography } from "@mui/material";
import { useState } from "react";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const HeroSection = () => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  return (
    <Stack className=" ">
      <Typography variant="h1" className=" font-bold " gutterBottom>
        Aye Min Aung
      </Typography>
      <Typography variant="h4" className=" font-bold " gutterBottom>
        <Typing />
      </Typography>
      <Stack direction="row" spacing={2}>
        {socialLinks?.map((social, index) => (
          <Tooltip key={index} title={social.name} placement="top-start">
            <IconButton
              className="bg-white"
              variant="contained"
              color={`${social.color}`}
              size={"large"}
              aria-label="Linkedin"
              style={{ backgroundColor: "#fff" }}
              href={social.link}
              target="_blank"
            >
              <social.icon sx={{ fontSize: 30 }} />
            </IconButton>
          </Tooltip>
        ))}
      </Stack>
      <Stack display={"flex"} flexDirection={"row"} mt={3} gap={4}>
        <Button
          variant="contained"
          color="warning"
          endIcon={<DownloadIcon />}
          href="https://drive.google.com/file/d/10D_BQ269zTTfCuHnwrs-AHxbmue0Kno-/view?usp=drivesdk"
          target="_blank"
        >
          Resume
        </Button>
        {/* <Button
          variant="contained"
          endIcon={<ForwardToInboxIcon />}
          onClick={handleOpen}
        >
          Contact
        </Button> */}
      </Stack>
    </Stack>
  );
};

export default HeroSection;
