import SkillShow from '@/components/Skills/SkillShow';
import Title from '@/components/Title/Title';
import { Stack } from '@mui/material';
import PageTransitionProvider from '../PageTransitionProvider';

export const metadata = {
  title: "Professional Skills | Aye Min Aung",
  description:
    "My Professional has strong foundataion at programming and web development design/developing...",
};

const Index = () => {
  return (
    <Stack className=' container'>
        <Title title={"Skills"}/>
        <PageTransitionProvider>
        <SkillShow/>
        </PageTransitionProvider>
    </Stack>
  )
}

export default Index;