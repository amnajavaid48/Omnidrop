import { Card } from "./ui/card";
import { Button } from "./ui/button";
import TickMark from "../assets/TickMark.png";

const Subscriptions = () => {
  const subsData = [
    {
      title: "All-in-One Monthly",
      price: (
        <>
          49.99$ <span className="text-[12px] font-normal">/months</span>
        </>
      ),
      isPopular: false,
      cardClass: "border border-[#E4E4E7] bg-white shadow-sm",
    },
    {
      title: "All-in-One Yearly",
      price: (
        <>
          39.99$
          <span className="text-[12px] font-normal">
            /month (Billed Yearly)
          </span>
        </>
      ),
      isPopular: true,
      // Figma exact gradient and border logic
      cardClass:
        "relative border-[6px] border-transparent [background:linear-gradient(white,white)_padding-box,linear-gradient(135deg,#7DECEF,#FF7D93,#BC7DFF,#7DECEF,#FFFB7D,#7DFF95,#242424)_border-box]",
    },
  ];

  const list = [
    { img: TickMark, title: "Access to all Products" },
    { img: TickMark, title: "Unlimited Spend" },
    { img: TickMark, title: "Unlimited Order Fulfillment" },
    { img: TickMark, title: "Unlimited Customers" },
  ];

  return (
    <div className="mx-4">
      <div className="max-w-225 mx-auto my-32">
        <div className="flex gap-10 flex-wrap justify-center">
          {subsData.map((item, index) => (
            <div key={index} className="relative">
              {/* Most Popular Badge */}
              {item.isPopular && (
                <div className="absolute -top-7 right-8 z-10">
                  <div className="bg-white border-[6px] border-transparent [background:linear-gradient(white,white)_padding-box,linear-gradient(to_right,#7DFF95,#7DECEF,#BC7DFF)_border-box] py-3 px-5 rounded-full shadow-md">
                    <span className="text-[14px] font-semibold font-chillax text-[#242424]">
                      MOST POPULAR
                    </span>
                  </div>
                </div>
              )}

              <Card
                className={`w-105 min-h-109.25 flex flex-col gap-8 rounded-[40px] px-4 ${item.cardClass}`}
              >
                <div>
                  <h1 className="text-[26px] font-bold text-[#18181B]">
                    {item.title}
                  </h1>
                  <p className="text-[36px] font-bold text-[#18181B]">
                    {item.price}
                  </p>
                </div>

                <Button
                  className="bg-[#242424] hover:bg-black h-12.5 w-full text-white text-[16px] 
                  font-bold rounded-full uppercase transition-all"
                >
                  Get Started
                </Button>

                <div className="space-y-4">
                  <h2 className="font-bold text-[18px] text-[#18181B]">
                    What you get:
                  </h2>
                  <div className="space-y-3">
                    {list.map((listItem, listIndex) => (
                      <div key={listIndex} className="flex items-center gap-3">
                        <img
                          src={listItem.img}
                          alt="tick"
                          className="w-5 h-5 object-contain"
                        />
                        <p className="font-medium text-[15px] text-[#18181B]">
                          {listItem.title}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Subscriptions;
