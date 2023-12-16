import Title from '@/components/Title/Title';
import { Stack, Typography } from '@mui/material';
import Image from 'next/image';
import React from 'react'

const Index = () => {
  return (
    <Stack className=' container'>
        <Title title={"Skills"}/>
        <Typography variant='h6' mt={3} textAlign={'center'} >
        I have a passion for continuous learning and a strong foundation in various languages, frameworks, and technologies.
        </Typography>
        <Typography variant='h6'  textAlign={'center'} >
        These are some of the major languages, technologies, tools and platforms I have worked with:
        </Typography>
        <Stack mt={3}>
            <Typography variant='h6' textAlign={'center'}  fontWeight={600}>
            Languages
            </Typography>
            <Stack display={'flex'} flexDirection={'row'} gap={2} mt={3} justifyContent={'center'}>
                <Image src={"/images/skills/php.png"} width={50} height={50} alt='PHP'/>
                <Image src={"/images/skills/js.png"} width={50} height={50} alt='javaScript'/>
                <Image src={"/images/skills/java.png"} width={50} height={50} alt='java'/>
            </Stack>
        </Stack>
        <Stack mt={3}>
            <Typography variant='h6' textAlign={'center'}  fontWeight={600}>
            Frameworks & Technologies
            </Typography>
            <Stack display={'flex'} flexDirection={'row'} gap={2} mt={3} justifyContent={'center'}>
                <Image src={"/images/skills/laravel.png"} width={50} height={50} alt='Laravel'/>
                <Image src={"/images/skills/react.png"} width={50} height={50} alt='React'/>
                <Image src={"/images/skills/vuejs.png"} width={50} height={50} alt='Vue'/>
            </Stack>
        </Stack>
        <Stack mt={3}>
            <Typography variant='h6' textAlign={'center'}  fontWeight={600}>
            Database & Tools
            </Typography>
            <Stack display={'flex'} flexDirection={'row'} gap={2} mt={3} justifyContent={'center'}>
                <Image src={"/images/skills/mysql.png"} width={50} height={50} alt='MySQL'/>
                <Image src={"/images/skills/git.png"} width={50} height={50} alt='Git'/>
                <Image src={"/images/skills/java.png"} width={50} height={50} alt='GitHub'/>
            </Stack>
        </Stack>
    </Stack>
  )
}

export default Index;