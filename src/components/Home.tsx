import Header from "./layouts/Header";
import bgImage from "../assets/bannerBG.png";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import Ellipse from "../assets/Ellipse 25.png";
import Ellipse2 from "../assets/Ellipse2.png";
import Ellipse3 from "../assets/Ellipse3.svg";
import Circle from "../assets/Circle.png";
const Home = () => {
  return (
    <div
      className="relative h-auto bg-cover bg-center mx-4 mt-2 rounded-[30px] overflow-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <Header />
      {/* Container for Content */}
      <div className="px-20 mt-9.25 ">
        <div className="flex flex-col md:flex-row items-start md:items-end">
          <h1
            className="text-[383px]   font-extrabold font-archivo  leading-none tracking-[-0.05em]  bg-linear-to-b
           from-white to-[#999999] bg-clip-text text-transparent w-117.25 overflow-hidden"
          >
            All
          </h1>

          {/* RIGHT SIDE TEXT & BUTTON */}
          <div className="mb-20  flex gap-6 items-center ">
            <p className="text-[18px] w-90.75 h-13.5 font-normal text-white  leading-relaxed">
              The All-In-One Platform To Start, <br /> Scale & Run Your
              Dropshipping Business
            </p>
            <Button
              className="rounded-full w-60.25 h-15 font-chillax  hover:bg-white border border-[#DEDEDE] bg-white 
                         px-10 py-6 text-[21px] font-medium text-[#111111]"
            >
              Start free trial
            </Button>
          </div>
        </div>
      </div>
      {/* IN ONE */}
      <h1
        className="text-[383px]   tracking-[-41.33px] relative -top-28 font-archivo whitespace-nowrap font-extrabold
         pl-78.75 pr-18  leading-none  bg-linear-to-b from-white
       to-[#999999] bg-clip-text text-transparent"
      >
        In One
      </h1>

      {/* Frame */}

      <div
        className=" rounded-[30px] relative  bg-white/5 backdrop-blur-xl border
       border-white/10 "
      >
        <div className="flex gap-6 justify-center items-center flex-wrap max-w-334.25  mx-auto py-7.25">
          <div className="w-105">
            <Card
              className="relative h-88 rounded-[24px] bg-linear-to-b from-[#1D1C20] to-[#454041]
             border border-white/10 overflow-hidden"
            >
              {/* TEXT */}
              <div className="relative z-10 pl-8.25 pt-7 w-90">
                <h1 className="text-[20px] font-medium text-white">
                  Fastest shipping, lowest rates
                </h1>

                <p className="mt-2 text-[15px] leading-[22.5px] text-white/80">
                  Giving your products the fastest shipping, lowest rates &
                  automatically fulfilled without you lifting a finger
                </p>
              </div>

              {/* CENTER BIG CIRCLE */}
              <div className=" flex justify-center items-center">
                <img
                  src={Ellipse}
                  alt=""
                  className="w-68 h-68 object-contain"
                />
              </div>

              {/* LEFT PILL */}
              <div className="absolute pl-3 top-60 justify-center flex items-center gap-1">
                <p className="text-sm text-white whitespace-nowrap   bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3 py-2">
                  Insights Of Best Seller
                </p>
                <img src={Circle} alt="" />
              </div>

              {/* RIGHT PILL */}
              <div className="absolute top-72 right-5 flex items-center gap-1">
                <img src={Circle} alt="" />
                <p className="text-sm text-white whitespace-nowrap bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-[42.5px] py-2">
                  Fastest Shipping
                </p>
              </div>
            </Card>
          </div>
          {/* Card 2 */}
          <div className="w-121.5">
            <Card
              className="  relative  h-88  rounded-[24px]  bg-linear-to-b from-[#1D1C20] to-[#454041]
                border border-white/10 overflow-hidden p-8"
            >
              {/* TEXT */}
              <div className="relative z-10">
                <h1 className="text-[20px] text-white font-medium leading-7.25">
                  Integrate your Shopify store <br /> with one click
                </h1>

                <p className="mt-2 text-[15px] text-white/80">
                  all your business metrics from one dashboard
                </p>
              </div>

              {/* IMAGE */}
              <img
                src={Ellipse2}
                alt=""
                className="absolute  pl-16.25 right-[0.1px]  object-contain object-bottom"
              />
            </Card>
          </div>
          {/* Card 3 */}
          <div className="w-90.25 ">
            <Card
              className=" bg-white/5 backdrop-blur-xl  relative h-88 rounded-[24px] bg-linear-to-b
               from-[#1D1C20] to-[#454041] border
               border-white/5  "
            >
              <h1 className="pl-8.25 font-medium text-[20px] text-white leading-6">
                5+ million
              </h1>
              <p className="pl-8.25 text-[15px]  font-normal text-white leading-[22.5px] mt-2">
                Products in our database
              </p>
              <img src={Ellipse3} alt="" className="mt-6.75" />
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Home;
