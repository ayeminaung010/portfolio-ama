import { Stack, Typography } from '@mui/material'
import Image from 'next/image'

const SkillCompo = () => {
  return (
    <>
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
                <Image src={"/images/skills/webp/php.webp"} width={50} height={50} alt='PHP'/>
                <Image src={"/images/skills/webp/js.webp"} width={50} height={50} alt='javaScript'/>
                <Image src={"/images/skills/webp/java.webp"} width={50} height={50} alt='java'/>
            </Stack>
        </Stack>
        <Stack mt={3}>
            <Typography variant='h6' textAlign={'center'}  fontWeight={600}>
            Frameworks & Technologies
            </Typography>
            <Stack display={'flex'} flexDirection={'row'} gap={2} mt={3} justifyContent={'center'}>
                <Image src={"/images/skills/webp/bootstrap.webp"} width={50} height={50} alt='Bootstrap'/>
                <Image src={"/images/skills/webp/react.webp"} width={50} height={50} alt='React Js'/>
                <Image src={"/images/skills/svg/redux.svg"} width={50} height={50} alt='Redux'/>
                <Image src={"/images/skills/webp/vuejs.webp"} width={50} height={50} alt='Vue Js'/>
                <Image src={"/images/skills/webp/laravel.webp"} width={50} height={50} alt='Laravel'/>
                <Image src={"/images/skills/webp/springboot.webp"} width={50} height={50} alt='Spring Boot'/>
                <Image src={"/images/skills/svg/next_js.svg"} width={50} height={50} alt='Spring Boot'/>
            </Stack>
        </Stack>
        <Stack mt={3}>
            <Typography variant='h6' textAlign={'center'}  fontWeight={600}>
            Database & Tools
            </Typography>
            <Stack display={'flex'} flexDirection={'row'} gap={2} mt={3} justifyContent={'center'}>
                <Image src={"/images/skills/webp/mysql.webp"} width={50} height={50} alt='MySQL'/>
                <Image src={"/images/skills/webp/git.webp"} width={50} height={50} alt='Git'/>
                <Image src={"/images/skills/webp/github.webp"} width={50} height={50} alt='GitHub'/>
            </Stack>
        </Stack>
    </>
  )
}

export default SkillCompo
