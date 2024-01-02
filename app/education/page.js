import EduTimeLine from '@/components/Education/EduTimeLine'
import Title from '@/components/Title/Title'
import { Stack } from '@mui/material'
import React from 'react'
import PageTransitionProvider from '../PageTransitionProvider';

export const metadata = {
  title: "Educational Background | Aye Min Aung",
  description:
    "I was passed matriculation exam at 2017-2018 in Myanmar.Then i was joined Government Technical Institute (Mawlamyine) as a electronic communication student.",
};

const Index = () => {
  return (
    <Stack >
      <Title title="Education"  />
      <PageTransitionProvider>
      <EduTimeLine />
      </PageTransitionProvider>
    </Stack>
  )
}

export default Index
