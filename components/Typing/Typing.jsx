import { Typography } from '@mui/material';
import { TypeAnimation } from 'react-type-animation';

const Typing = () => {
  return (
    <>  
        <Typography variant='span' fontSize={"1em"}>I&apos;m </Typography>
        <TypeAnimation
        className=' text-gold'
        sequence={[
            "Frontend Developer", // Types 'One'
            2000, // Waits 1s
            "Backend Developer", // Deletes 'One' and types 'Two'
            2000, // Waits 2s
            "Freelance Developer", // Types 'Three' without deleting 'Two'
            2000,
        ]}
        wrapper="span"
        cursor={true}
        repeat={Infinity}
        style={{ fontSize: '1em',display: 'inline-block' }}
        />
    </>
  )
}

export default Typing
