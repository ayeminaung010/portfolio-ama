"use client"
import { Stack } from "@mui/material"
import { Triangle } from "react-loader-spinner"

const HashSpinner = () => {
  return (
    <Stack justifyContent={'center'} display={'flex'} className=" h-96" alignItems={'center'}>
        <Triangle
        height="80"
        width="80"
        color="#f39c12"
        ariaLabel="triangle-loading"
        wrapperStyle={{}}
        wrapperClassName=""
        visible={true}
      />
    </Stack>
  )
}

export default HashSpinner
