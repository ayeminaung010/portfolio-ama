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


const Contact = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm()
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
        toast.error('👩 Message Sent Failed!');
    });
  }

  return (
    <div className=" my-16" id='contact'>
      <Title title="Get In Touch" />
      <div className="text-center mt-2">
        <p>Don&apos;t be Hesitate To Contact Me</p>
      </div>
      <div className="flex flex-wrap gap-10 mt-10 md:justify-start justify-center ">
        <div className="  sm:w-6/12 w-full">
        <form onSubmit={handleSubmit(onSubmit)} ref={form}>
            <div className=" my-4">
              <label htmlFor="">Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="contact-input "
                {...register("name",{ required: "Name is required" })}
              />
              <small className=" text-danger ">
                {errors.name && errors.name?.message}
              </small>
            </div>
            <div className=" my-4">
              <label htmlFor="">Subject</label>
              <input
                type="text"
                placeholder="Enter subject"
                className="contact-input "
                {...register("subject",{ required: "Subject is required" })}
              />
              <small className=" text-danger ">
                {errors.subject && errors.subject?.message}
              </small>
            </div>
            <div className=" my-4">
              <label htmlFor="">Email</label>
              <input
                type="text"
                placeholder="Enter your email"
                className="contact-input "
                {...register("email",{ required: "Email is required" })}
              />
              <small className=" text-danger ">
                {errors.email && errors.email?.message}
              </small>
            </div>
            <div className=" my-4">
              <label htmlFor="">Message</label>
              <textarea
                className="contact-input "
                placeholder="Enter your message"
                rows={5}
                {...register("message",{ required: "Message is required" })}
              />
              <small className=" text-danger ">
                {errors.message && errors.message?.message}
              </small>
            </div>
            <div className=" my-4">
              <button type="submit" className=" bg-gold px-3 py-2 w-full rounded-md shadow hover:bg-warning hover:border hover:border-white hover:shadow-lg transition-all duration-300">
                {
                  loading ? (<CircularProgress size={20}  />) : (
                    <span>Send <SendIcon className=" ms-3"/></span>
                  )
                }
                
              </button>
            </div>
          </form>
        </div>
        <div className="">
          <div className="">
            <Image
              src={"/svg/contact.svg"}
              width={200}
              height={200}
              alt="Contact"
            />
          </div>
          <div className="mt-10 ">
            <div className=" flex flex-wrap  flex-col gap-5">
              <div className="">
                <ShareLocationOutlinedIcon fontSize={"large"} />{" "}
                <span>Chiang Rai , Thailand</span>
              </div>
              <div className="">
                <LocalPhoneOutlinedIcon fontSize={"large"} />{" "}
                <span>
                  <Link href="tel:+959987100251">+959 987100251 |</Link>
                </span>
                <span>
                  <Link href="tel:+66611490027"> +66 611490027 </Link>
                </span>
              </div>
              <div className="">
                <MarkEmailReadOutlinedIcon fontSize={"large"} />{" "}
                <span>
                  <Link href="mailto:ayeminaung11.ama@gmail.com">
                    ayeminaung11.ama@gmail.com
                  </Link>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
