import emailjs from '@emailjs/browser';
import LocalPhoneOutlinedIcon from "@mui/icons-material/LocalPhoneOutlined";
import MarkEmailReadOutlinedIcon from "@mui/icons-material/MarkEmailReadOutlined";
import SendIcon from "@mui/icons-material/Send";
import ShareLocationOutlinedIcon from "@mui/icons-material/ShareLocationOutlined";
import { CircularProgress } from '@mui/material';
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from 'react';
import { useForm } from "react-hook-form";
import { toast } from 'react-toastify';
import Title from "../Title/Title";
import { motion } from 'framer-motion';

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  
  const [loading, setLoading] = useState(false);

  const service_id = 'service_9talc7j';
  const template_id = 'template_yu1cyn3';
  const public_key = 'WaWUHj4oU5h_Cy67a';

  const form = useRef();
  
  const onSubmit = (data) => {
    setLoading(true);
    emailjs.sendForm(service_id, template_id, form.current, public_key)
    .then((result) => {
        if(result.text === "OK"){
          toast.success('👩‍💻 Message Sent Successfully!');
          setLoading(false);
          reset();
        }
    }, (error) => {
        console.log(error.text); 
        setLoading(false);
        toast.error('👩 Message Sending Failed!');
    });
  }

  const formAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.1, duration: 0.5 }
    })
  };

  const contactIconAnimation = {
    rest: { scale: 1 },
    hover: { scale: 1.1, rotate: 5 }
  };

  return (
    <div className="my-24 py-8 px-4 sm:px-6 rounded-xl bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 shadow-xl" id='contact'>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <Title title="Get In Touch" />
      </motion.div>
      
      <motion.div 
        className="text-center mt-2"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        viewport={{ once: true }}
      >
        <p className="text-lg text-gray-600 dark:text-gray-300">Don&apos;t be Hesitate To Contact Me</p>
      </motion.div>
      
      <div className="flex flex-wrap gap-10 mt-10 md:justify-start justify-center">
        <motion.div 
          className="sm:w-6/12 w-full"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={1}
          variants={formAnimation}
        >
          <form onSubmit={handleSubmit(onSubmit)} ref={form} className="space-y-4">
            <div className="relative">
              <label htmlFor="name" className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                id="name"
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-gray-800 transition-all duration-300"
                {...register("name", { 
                  required: "Name is required",
                  pattern: {
                    value: /^[A-Za-z\s]+$/i,
                    message: "Please enter a valid name"
                  }
                })}
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
              )}
            </div>
            
            <div className="relative">
              <label htmlFor="subject" className="block text-sm font-medium mb-1">Subject</label>
              <input
                type="text"
                id="subject"
                placeholder="Enter subject"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-gray-800 transition-all duration-300"
                {...register("subject", { required: "Subject is required" })}
              />
              {errors.subject && (
                <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>
              )}
            </div>
            
            <div className="relative">
              <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-gray-800 transition-all duration-300"
                {...register("email", { 
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address"
                  }
                })}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
              )}
            </div>
            
            <div className="relative">
              <label htmlFor="message" className="block text-sm font-medium mb-1">Message</label>
              <textarea
                id="message"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white dark:bg-gray-800 transition-all duration-300"
                placeholder="Enter your message"
                rows={5}
                {...register("message", { required: "Message is required" })}
              />
              {errors.message && (
                <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>
              )}
            </div>
            
            <motion.button 
              type="submit" 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-amber-500 to-amber-600 w-full text-white rounded-lg py-3 px-6 font-medium transition-all duration-300 hover:shadow-lg hover:shadow-amber-200/50 flex justify-center items-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <CircularProgress size={24} className="text-white" />
              ) : (
                <>
                  Send <SendIcon className="ml-1"/>
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
        
        <motion.div 
          className="flex-1 min-w-[300px]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={2}
          variants={formAnimation}
        >
          <motion.div 
            className="flex justify-center"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Image
              src={"/svg/contact.svg"}
              width={250}
              height={250}
              alt="Contact"
              className="drop-shadow-xl"
            />
          </motion.div>
          
          <motion.div 
            className="mt-10 space-y-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="flex items-center gap-3 group"
              variants={contactIconAnimation}
              initial="rest"
              whileHover="hover"
            >
              <div className="p-3 rounded-full bg-amber-100 dark:bg-amber-900 text-amber-600 dark:text-amber-300">
                <ShareLocationOutlinedIcon fontSize={"medium"} />
              </div>
              <span className="text-gray-700 dark:text-gray-300 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">Chiang Rai, Thailand</span>
            </motion.div>
            
            <motion.div 
              className="flex items-center gap-3 group"
              variants={contactIconAnimation}
              initial="rest"
              whileHover="hover"
            >
              <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
                <LocalPhoneOutlinedIcon fontSize={"medium"} />
              </div>
              <div className="text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                <Link href="tel:+959987100251" className="hover:underline">+959 987100251</Link> |
                <Link href="tel:+66611490027" className="hover:underline"> +66 611490027</Link>
              </div>
            </motion.div>
            
            <motion.div 
              className="flex items-center gap-3 group"
              variants={contactIconAnimation}
              initial="rest"
              whileHover="hover"
            >
              <div className="p-3 rounded-full bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300">
                <MarkEmailReadOutlinedIcon fontSize={"medium"} />
              </div>
              <Link 
                href="mailto:ayeminaung11.ama@gmail.com" 
                className="text-gray-700 dark:text-gray-300 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors hover:underline"
              >
                ayeminaung11.ama@gmail.com
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
