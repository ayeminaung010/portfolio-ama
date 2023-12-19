import SkillShow from '@/components/Skills/SkillShow';
import Title from '@/components/Title/Title';
import { Stack } from '@mui/material';

const Index = () => {
  return (
    <Stack className=' container'>
        <Title title={"Skills"}/>
        <SkillShow/>
    </Stack>
  )
}

export default Index;