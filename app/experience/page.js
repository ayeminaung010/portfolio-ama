import ExpCard from '@/components/Experience/ExpCard'
import Title from '@/components/Title/Title'
import { Stack } from '@mui/material'
import React from 'react'

const Index = () => {
  return (
    <Stack>
        <Title title="Experience"  />
        <div className='mt-5 '>
          <ExpCard/>
        </div>
    </Stack>
  )
}

export default Index
