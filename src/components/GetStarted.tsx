import BgImg from "../assets/GetStartedBg.png";
import { Button } from "./ui/button";
import { MoveUpRight } from "lucide-react"; // Arrow icon ke liye
import ArrowImg from "../assets/ArrowImg.png";
const GetStarted = () => {
  return (
    <div className="">
      <div
        className=" h-[524px] rounded-t-[30px] overflow-hidden relative flex flex-col items-center justify-center text-center bg-cover bg-center"
        style={{ backgroundImage: `url(${BgImg})` }}
      >
        {/* Content */}
        <h1 className="text-white text-[88px] md:text-[64px] font-normal">
          Now it’s your turn
        </h1>

        <Button
          className="bg-white mt-[60px] hover:bg-gray-100 h-[64px] w-[234px] rounded-[200px]
          flex items-center justify-between p-1 pl-[34px] transition-all duration-300 shadow-lg"
        >
          <span className="text-[22px] font-medium text-[#242424] leading-[28px]">
            Get Started
          </span>

          {/* Yellow Icon Circle */}
          <div className="bg-[#FFC700] rounded-full w-[48px] h-[48px] flex items-center justify-center">
            {/* <MoveUpRight size={24} className="text-black" strokeWidth={2.5} /> */}
            <img src={ArrowImg} alt="" />
          </div>
        </Button>
      </div>
    </div>
  );
};

export default GetStarted;
