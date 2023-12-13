"use client"
import Typing from "@/components/Typing/Typing";
import FacebookIcon from "@mui/icons-material/Facebook";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import TelegramIcon from "@mui/icons-material/Telegram";
import { IconButton, Stack, Typography } from "@mui/material";

export default function Home() {
  return (
    <main className="container mx-auto flex my-24 justify-center  items-center">
      <Stack className=" ">
        <Typography variant="h1" className=" font-bold " gutterBottom>
          Aye Min Aung
        </Typography>
        <Typography variant="h4" className=" font-bold " gutterBottom>
          {/* I&apos;m a Developer */}
          <Typing/>
        </Typography>
        <Stack direction="row" spacing={2}>
          <IconButton
            color="info"
            size={"large"}
            aria-label="Linkedin"
            style={{ backgroundColor:"#fff" }}
          >
            <LinkedInIcon sx={{ fontSize: 30 }} />
          </IconButton>
          <IconButton
            color="primary"
            size={"large"}
            aria-label="Facebook"
            style={{ backgroundColor:"#fff" }}
          >
            <FacebookIcon sx={{ fontSize: 30 }} />
          </IconButton>
          <IconButton
            size={"large"}
            aria-label="GitHub"
            style={{ backgroundColor:"#fff" }}
          >
            <GitHubIcon sx={{ fontSize: 30 }} />
          </IconButton>
          <IconButton
            color="primary"
            size={"large"}
            aria-label="Mail"
            style={{ backgroundColor:"#fff" }}
          >
            <MailOutlineIcon sx={{ fontSize: 30 }} />
          </IconButton>
          <IconButton
            color="info"
            size={"large"}
            aria-label="Telegram"
            style={{ backgroundColor:"#fff" }}
          >
            <TelegramIcon sx={{ fontSize: 30 }} />
          </IconButton>
        </Stack>
      </Stack>
    </main>
  );
}
