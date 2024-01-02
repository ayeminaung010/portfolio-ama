import { backendSkills, frontendSkills, useTools } from "@/lib/data";
import { Box, Stack, Typography } from "@mui/material";
import ProgressSkill from "./ProgressSkill";

const SkillShow = () => {
  return (
    <Box sx={{ my: 2 }}>
      <Typography variant="h6" mt={2} textAlign={"center"}>
        I have a passion for continuous learning and a strong foundation in
        various languages, frameworks, and technologies.
      </Typography>
      <Typography variant="h6" textAlign={"center"}>
        These are some of the major languages, technologies, tools and platforms
        I have worked with:
      </Typography>
      <Stack >
        <Typography variant="h5" my={2} fontWeight={"600"}>
          Frontend
        </Typography>
        <ProgressSkill skills={frontendSkills} />
      </Stack>
      <Stack>
        <Typography variant="h5" my={2} fontWeight={"600"}>
          Backend
        </Typography>
        <ProgressSkill skills={backendSkills} />
      </Stack>
      <Stack>
        <Typography variant="h5" my={2} fontWeight={"600"}>
          Database & Tools
        </Typography>
        <ProgressSkill skills={useTools} />
      </Stack>
    </Box>
  );
};

export default SkillShow;
