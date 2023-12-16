"use client";
import React from "react";
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from "@mui/lab";
import { Typography } from "@mui/material";

const EduTimeLine = () => {
  return (
    <Timeline position="alternate">
      <TimelineItem>
        <TimelineOppositeContent color=" text-white">
          2017-2018
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>Undergraduate </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent color=" text-white">
          2018-2020
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>
          
          <Typography variant="h6">
            Government Technical Institute
          </Typography>
          <Typography variant="span">
            Electronic Communication
          </Typography>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent color=" text-white">
          2022
        </TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot />
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>
          
          <Typography variant="h6">
            Started Learning Web Development
          </Typography>
          <Typography variant="span">
            C,C++ 
          </Typography>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  );
};

export default EduTimeLine;
