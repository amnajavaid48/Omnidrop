import { Card } from "./ui/card";
import DropShipperImg from "../assets/DropShipperImg.png";
import DropShipperCard1 from "../assets/DropCard1.png";
import DropShipperCard2 from "../assets/DropCard2.png";
import { Button } from "./ui/button";
import { ArrowUpRight } from "lucide-react";

const DropSHipper = () => {
  const cardData = [
    {
      topImg: DropShipperImg,
      bottomImg: DropShipperCard1,
      title: (
        <>
          Product <br /> Sourcing
        </>
      ),
      descp: (
        <>
          Over 1M+ products from the highest quality <br /> suppliers at the
          lowest prices with the fastest <br /> shipping times.
        </>
      ),
      topImgClass: "w-86 h-62.75 pt-11.75",
      titleClass: "text-[32px] leading-9",
      paddingTop: "pt-16",
    },
    {
      topImg: DropShipperCard2,
      bottomImg: DropShipperCard1,
      title: (
        <>
          Automated <br /> Fulfillment
        </>
      ),
      descp: (
        <>
          In just a few clicks connect your online store <br /> to Omnidrop &
          automate all your product <br /> fulfillment
        </>
      ),
      topImgClass: "w-105 h-62.75 pt-11.13",
      titleClass: "text-[36px] leading-9.75",
      paddingTop: "pt-16.75",
    },
  ];
  return (
    <div className="mx-3.5 my-32.5">
      {/* Title */}
      <div className="px-14.5 flex justify-center  items-center">
        <h1 className=" text-[64px] text-center w-223 font-chillax font-normal leading-15.75 tracking-[-2.5%]">
          Discover why thousands of <br /> dropshippers use Omnidrop
        </h1>
      </div>
      {/* Card */}
      <div className="max-w-225 h-145.5 pb-3.25 mx-auto mt-20 flex flex-wrap justify-center gap-15">
        {cardData.map((item, index) => (
          <Card
            key={index}
            className="rounded-4xl border-r-[#FFACFF] border-b-[#FFACFF] border-l-[#FFACFF] w-105 h-145.5 py-0 overflow-hidden"
          >
            {/* Top Image */}
            <div className="flex justify-center w-105 items-center">
              <img src={item.topImg} alt="" className={item.topImgClass} />
            </div>
            {/* Bottom Image + Text */}
            <div className="relative">
              <div
                className={`absolute  space-y-5 ${item.paddingTop} pl-[28.47px] z-10`}
              >
                <h3
                  className={`${item.titleClass} text-[#242424] font-chillax font-normal w-[322.4px]`}
                >
                  {item.title}
                </h3>
                <p className="text-sm font-normal opacity-80 leading-6.25 text-[#242424]">
                  {item.descp}
                </p>

                <Button className=" flex items-center justify-between w-full max-w-89.25 bg-white rounded-[200px] pr-1 pl-4">
                  <span className="text-[16px] font-medium font-chillax leading-7 text-[#242424]">
                    Learn more
                  </span>

                  <span className="flex items-center justify-center w-[32.95px] h-[32.95px] rounded-full bg-black">
                    <ArrowUpRight className="text-white " />
                  </span>
                </Button>
              </div>
              <img src={DropShipperCard1} alt="" className="w-full" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
export default DropSHipper;
