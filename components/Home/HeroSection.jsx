import React from 'react'
import Typing from "@/components/Typing/Typing";
import FacebookIcon from "@mui/icons-material/Facebook";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import TelegramIcon from "@mui/icons-material/Telegram";
import { IconButton, Stack, Typography } from "@mui/material";

const HeroSection = () => {
  return (
<Stack className=" ">
    <Typography variant="h1" className=" font-bold " gutterBottom>
      Aye Min Aung
    </Typography>
    <Typography variant="h4" className=" font-bold " gutterBottom>
      <Typing/>
    </Typography>
    <Stack direction="row" spacing={2}>
      <IconButton
        color="info"
        size={"large"}
        aria-label="Linkedin"
        style={{ backgroundColor:"#fff" }}
        href='https://www.linkedin.com/in/aye-min-aung-82886823a/'
        target="_blank"
      >
        <LinkedInIcon sx={{ fontSize: 30 }} />
      </IconButton>
      <IconButton
        color="primary"
        size={"large"}
        aria-label="Facebook"
        style={{ backgroundColor:"#fff" }}
        href='https://www.facebook.com/ama.yasuo/'
        target="_blank"
      >
        <FacebookIcon sx={{ fontSize: 30 }} />
      </IconButton>
      <IconButton
        size={"large"}
        aria-label="GitHub"
        style={{ backgroundColor:"#fff" }}
        href='https://github.com/ayeminaung010'
        target="_blank"
      >
        <GitHubIcon sx={{ fontSize: 30 }} />
      </IconButton>
      <IconButton
        color="primary"
        size={"large"}
        aria-label="Mail"
        style={{ backgroundColor:"#fff" }}
        href='mailto:ayeminaung.mf@gmail.com'
        target="_blank"
      >
        <MailOutlineIcon sx={{ fontSize: 30 }} />
      </IconButton>
      <IconButton
        color="info"
        size={"large"}
        aria-label="Telegram"
        style={{ backgroundColor:"#fff" }}
        href='https://t.me/yasuo_blah'
        target="_blank"
      >
        <TelegramIcon sx={{ fontSize: 30 }} />
      </IconButton>
    </Stack>
  </Stack>
  )
}

export default HeroSection
