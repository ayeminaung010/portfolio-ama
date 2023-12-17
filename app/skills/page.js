import SkillCompo from '@/components/Skills/SkillCompo';
import Title from '@/components/Title/Title';
import { Stack } from '@mui/material';

const Index = () => {
  return (
    <Stack className=' container'>
        <Title title={"Skills"}/>
        <SkillCompo/>
    </Stack>
  )
}

export default Index;