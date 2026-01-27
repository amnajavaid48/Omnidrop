import logo from "../../assets/omnidropLogo.png";
import { Button } from "../ui/button";
const Header = () => {
  return (
    <div className="flex justify-between items-center absolute top-0 left-0 w-full pl-10.5 pr-12 pt-8">
      <img src={logo} alt="" className="h-8" />
      <Button className="text-[16px]  w-31.5 h-10 backdrop-blur-[6.7px]  font-medium text-[#242424] bg-[#F9CB22]  px-5 py-2 rounded-[30px] leading-6  hover:bg-[#f5c400]/90">
        Contact us
      </Button>
    </div>
  );
};
export default Header;
