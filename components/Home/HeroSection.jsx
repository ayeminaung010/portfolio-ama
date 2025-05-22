"use client"
import Typing from "@/components/Typing/Typing";
import { socialLinks } from "@/lib/data";
import ContactsIcon from '@mui/icons-material/Contacts';
import DownloadIcon from "@mui/icons-material/Download";
import { Button, IconButton, Stack, Tooltip, Typography } from "@mui/material";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative z-10"
    >
      <Stack className="relative">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Typography variant="h1" className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-pink-600" gutterBottom>
            Aye Min Aung
          </Typography>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Typography variant="h4" className="font-bold" gutterBottom>
            <Typing />
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Stack direction="row" spacing={2} className="my-4">
            {socialLinks?.map((social, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Tooltip title={social.name} placement="top-start">
                  <IconButton
                    className="bg-gradient-to-r from-gray-100 to-gray-200 shadow-md hover:shadow-lg transition-all duration-300"
                    variant="contained"
                    color={`${social.color}`}
                    size={"large"}
                    aria-label={social.name}
                    href={social.link}
                    target="_blank"
                  >
                    <social.icon sx={{ fontSize: 30 }} />
                  </IconButton>
                </Tooltip>
              </motion.div>
            ))}
          </Stack>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Stack display={"flex"} flexDirection={"row"} mt={3} gap={4}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="contained"
                className="bg-gradient-to-r from-amber-500 to-amber-700 shadow-md hover:shadow-amber-200/50 transition-all duration-300"
                endIcon={<DownloadIcon />}
                href="https://drive.google.com/file/d/1UrhTH4O9bocW3-zZCSe498dgfH4usnos/view?usp=sharing"
                target="_blank"
                sx={{ borderRadius: '8px', padding: '10px 24px' }}
              >
                Resume
              </Button>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outlined"
                endIcon={<ContactsIcon />}
                color="primary"
                href="#contact"
                sx={{ borderRadius: '8px', padding: '10px 24px', borderWidth: '2px' }}
                className="hover:shadow-primary/30 transition-all duration-300"
              >
                Contact
              </Button>
            </motion.div>
          </Stack>
        </motion.div>
        
        {/* Decorative elements */}
        <div className="absolute -z-10 top-20 -left-10 w-20 h-20 bg-gradient-to-r from-amber-300/20 to-amber-500/20 rounded-full blur-xl"></div>
        <div className="absolute -z-10 bottom-10 right-20 w-32 h-32 bg-gradient-to-r from-blue-300/20 to-purple-500/20 rounded-full blur-xl"></div>
      </Stack>
    </motion.div>
  );
};

export default HeroSection;
