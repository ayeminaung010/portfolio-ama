"use client"
import { CssBaseline } from '@mui/material'
import { ThemeProvider } from 'next-themes'

const Provider = ({children}) => {
  return (
    <ThemeProvider enableSystem={false} attribute="class">
        {children}
    </ThemeProvider>
  )
}

export default Provider
