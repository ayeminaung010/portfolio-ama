"use client";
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

const EduTimeLine = () => {
  return (
    <Timeline position="alternate" className=" mt-5">
      <TimelineItem>
        <TimelineOppositeContent color=" text-white">
          2018 - 2020
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>
          <Typography variant="h6" fontWeight={'600'}>Government Technical Institute - Mawlamyine</Typography>
          <Typography variant="span">Diploma in Electronic Communication</Typography>
        </TimelineContent>
      </TimelineItem>

      <TimelineItem className=" mt-3">
        <TimelineOppositeContent color=" text-white">
          2022 - 2023
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>
          <Typography variant="h6" fontWeight={'600'}>Learn Web Development</Typography>
          <Stack
            display={"flex"}
            mt={2}
            justifyContent={"end"}
            flexDirection={"row"}
            gap={1}
          >
            <div className=" badge">
              <Typography variant="em">MMS IT</Typography>
            </div>
            <div className=" badge">
              <Typography variant="em">CodeLab</Typography>
            </div>
            <div className=" badge">
              <Typography variant="em">National Cyber City</Typography>
            </div>
          </Stack>
        </TimelineContent>
      </TimelineItem>

      <TimelineItem className=" mt-3">
        <TimelineOppositeContent color=" text-white">
          Class of 2023
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>
          <Typography variant="h6" fontWeight={'600'}>Java Web Development</Typography>
          <Stack display={"flex"}
          mt={2}
          justifyContent={"start"}
          flexDirection={"row"}
          gap={1}>
          <div className=" badge">
              <Typography variant="em">ACE Inspiration</Typography>
            </div>
          </Stack>
        </TimelineContent>
      </TimelineItem>
      
      <TimelineItem className=" mt-3">
        <TimelineOppositeContent color=" text-white">
          2024 - Present
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>
          <Typography variant="h6" fontWeight={'600'}>Bachelor of Engineering Programme in Software Engineering</Typography>
          <Stack
            display={"flex"}
            mt={2}
            justifyContent={"end"}
            flexDirection={"row"}
            gap={1}
          >
            <div className=" badge">
              <Typography variant="em">Mae Fah Luang University - Chiang Rai,Thailand </Typography>
            </div>
          </Stack>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  );
};

export default EduTimeLine;
