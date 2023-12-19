import Typing from "@/components/Typing/Typing";
import { socialLinks } from "@/lib/data";
import { IconButton, Stack, Tooltip, Typography } from "@mui/material";

const HeroSection = () => {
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
    </Stack>
  );
};

export default HeroSection;
