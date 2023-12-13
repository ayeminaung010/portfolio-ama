import { Typography } from '@mui/material';
import { TypeAnimation } from 'react-type-animation';

const Typing = () => {
  return (
    <>  
        {/* <Typography variant='span' fontSize={"1em"}>I&apos;m </Typography> */}
        <TypeAnimation
        sequence={[
            "I'm a Web Developer", // Types 'One'
            2000, // Waits 1s
            "I'm a Freelancer", // Deletes 'One' and types 'Two'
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
