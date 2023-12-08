const { default: Link } = require("next/link");
import "./Header.min.css"

const Header = () => {
  return (
    <nav className=" container mx-auto  text-white py-6 ">
      <div className="flex justify-between">
        <div className="">
          <span className=" font-bold  text-xl" >
            {" "}
            &lt; AYE MIN AUNG &gt;
          </span>
        </div>
        <div className="">
          <ul className=" flex gap-10 ">
            <Link href={"#"} className={"animoGradientBorder active"} ><li>Home</li></Link>
            <Link href={"#"} className={"animoGradientBorder"}><li>About</li></Link>
            <Link href={"#"} className={"animoGradientBorder"}><li>Skills</li></Link>
            <Link href={"#"} className={"animoGradientBorder"}><li>Education</li></Link>
            <Link href={"#"} className={"animoGradientBorder"}><li>Experience</li></Link>
            <Link href={"#"} className={"animoGradientBorder"}><li>Projects</li></Link>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
