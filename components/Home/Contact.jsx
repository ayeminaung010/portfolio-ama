import LocalPhoneOutlinedIcon from "@mui/icons-material/LocalPhoneOutlined";
import MarkEmailReadOutlinedIcon from "@mui/icons-material/MarkEmailReadOutlined";
import SendIcon from "@mui/icons-material/Send";
import ShareLocationOutlinedIcon from "@mui/icons-material/ShareLocationOutlined";
import { Button } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import Title from "../Title/Title";

const Contact = () => {
  return (
    <div className=" my-16">
      <Title title="Get In Touch" />
      <div className="text-center mt-2">
        <p>Do Not Hesitate To Contact Me</p>
      </div>
      <div className="flex flex-wrap gap-10 mt-10 md:justify-start justify-center ">
        <div className="  md:w-6/12 ">
          <div className=" my-3">
            <label htmlFor="">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="contact-input "
            />
          </div>
          <div className=" my-3">
            <label htmlFor="">Email</label>
            <input
              type="text"
              placeholder="Enter your email"
              className="contact-input "
            />
          </div>
          <div className=" my-3">
            <label htmlFor="">Message</label>
            <textarea
              className="contact-input "
              placeholder="Enter your message"
              rows={5}
            />

            <Button
              variant="contained"
              color="warning"
              endIcon={<SendIcon />}
              href="https://drive.google.com/file/d/10D_BQ269zTTfCuHnwrs-AHxbmue0Kno-/view?usp=drivesdk"
              target="_blank"
            >
              Send
            </Button>
          </div>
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
          <div className="mt-10">
            <div className=" flex flex-wrap  flex-col gap-3">
              <div className="">
                <ShareLocationOutlinedIcon fontSize={"large"} /> {" "}
                <span>SanChaung Township{" "}, {" "} Yangon{" "}, {" "}Myanmar</span>
              </div>
              <div className="">
                <LocalPhoneOutlinedIcon fontSize={"large"} />{" "}
                <span>
                    <Link href="tel:+959987100251">+959 987100251</Link>
                </span>
              </div>
              <div className="">
                <MarkEmailReadOutlinedIcon fontSize={"large"} />{" "}
                <span><Link href="mailto:ayeminaung.mf@gmail.com">ayeminaung.mf@gmail.com</Link></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
