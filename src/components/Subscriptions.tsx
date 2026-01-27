import { Card } from "./ui/card";
import { Button } from "./ui/button";
import TickMark from "../assets/TickMark.png";

const Subscriptions = () => {
  const subsData = [
    {
      title: " All-in-One Monthly",
      price: (
        <>
          49.99$ <span className="text-[12px] font-normal">/months</span>
        </>
      ),
      cardClass:
        "border border-[#E4E4E7] shadow-[0_12px_20px_0_rgba(172,172,183,0.25)] bg-white",
    },
    {
      title: "All-in-One Yearly",
      price: (
        <>
          39.99${" "}
          <span className="text-[12px] font-normal">
            /month (Billed Yearly)
          </span>
        </>
      ),
      cardClass:
        "border-[6px] border-transparent [background:linear-gradient(white,white)_padding-box,linear-gradient(to_right,#FFFB7D,#7DFF95,#7DECEF,#BC7DFF,#FF7D93)_border-box]",
    },
  ];

  const list = [
    {
      img: TickMark,
      title: "Access to all Products",
    },
    {
      img: TickMark,
      title: "Unlimited Spend",
    },
    {
      img: TickMark,
      title: "Unlimited Order Fulfillment",
    },
    {
      img: TickMark,
      title: "Unlimited Customers",
    },
  ];

  return (
    <div className="mx-4">
      <div className="max-w-225 mx-auto my-32.5">
        <div className="flex gap-15 flex-wrap justify-center">
          {subsData.map((item, index) => (
            <Card
              key={index}
              className={`w-105 space-y-8 rounded-4xl py-0 pt-6 px-4 pb-4 ${item.cardClass}`}
            >
              <div>
                <h1 className="text-[26px] font-semibold text-[#18181B]">
                  {item.title}
                </h1>
                <p className="text-[36px] font-medium text-[#18181B]">
                  {item.price}
                </p>
              </div>

              <Button
                className="bg-[#242424] h-[42px] py-3 px-5 text-white text-[16px] 
            font-semibold rounded-[30px]"
              >
                GET STARTED
              </Button>
              <div className="space-y-4">
                <h1 className="font-medium text-[19px] text-[#18181B] leading-[114.99999999999999%] ">
                  What you get:
                </h1>
                <div>
                  {list.map((listItem, listIndex) => (
                    <div
                      key={listIndex}
                      className="flex items-center gap-4 pl-2 pb-4 pr-4"
                    >
                      <img src={listItem.img} alt="" />
                      <p className="font-medium text-[14px] text-[#18181B] leading-[125%]">
                        {listItem.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Subscriptions;
