"use client";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineItem,
  TimelineOppositeContent,
  TimelineSeparator,
} from "@mui/lab";
import { Stack, Typography } from "@mui/material";

const ExpCard = () => {
  return (
    <Timeline position="alternate">
      <TimelineItem>
        <TimelineOppositeContent
          sx={{ m: "auto 0" }}
          align="right"
          variant="body2"
        >
          2023 - April to August
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineConnector />
          <TimelineDot>
            <LaptopMacIcon />
          </TimelineDot>
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent sx={{ py: "12px", px: 2 }}>
          <Typography variant="h6" fontWeight={"bold"} component="span">
            YOLO Digital Marketing
          </Typography>
          <Stack>
            <Typography variant="span">Junior Web Developer</Typography>
          </Stack>
          <div className=" mt-2 ms-3">
            <ul className=" list-disc">
              <li>Developed frontend and backend web applications for various clients, utilizing technologies such as HTML, CSS, JavaScript, and frameworks like React and Laravel.</li>
              <li>Built and customized portfolio websites for companies.</li>
              <li>Deployed web applications on web hosting.</li>
              <li>Collaborated with team to troubleshoot and fix bugs in their web applications, providing timely solutions to enhance performance and user experience.</li>
            </ul>
          </div>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  );
};

export default ExpCard;
