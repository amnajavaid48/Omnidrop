import Arrow from "../assets/Arrow.png";
const FAQ = () => {
  const data = [
    {
      title: "What is Omnidrop?",
      arrowImg: Arrow,
      desc: "Omnidrop is an all-in-one platform designed to help dropshippers start, scale, and run their businesses with ease",
    },
    {
      title: " Who is Omnidrop for?",
      arrowImg: Arrow,
      desc: (
        <>
          Omnidrop is built for both beginners and experienced dropshippers.
          Whether you’re just starting out or looking to scale your existing{" "}
          <br />
          business, Omnidrop provides the tools and insights you need to grow.
        </>
      ),
    },
    {
      title: "How do I get started with Omnidrop?",
      arrowImg: Arrow,
      desc: (
        <>
          Getting started is simple. Just connect your Shopify store to
          Omnidrop, and you’ll be ready to start using all of our powerful
          features. No <br /> complicated setup required.
        </>
      ),
    },
    {
      title: " What does the Omnidrop pricing plan include?",
      arrowImg: Arrow,
      desc: (
        <>
          With Omnidrop’s single, all-inclusive pricing plan, you get full
          access to the entire platform and all its powerful features for one{" "}
          <br /> subscription price. Order fulfillment costs are paid separately
          as you process orders through your store, so you only pay for what you
          fulfill.
        </>
      ),
    },
    {
      title: "How does Omnidrop protect my store’s data?",
      arrowImg: Arrow,
      desc: (
        <>
          Your privacy and security are our top priorities. With Omnidrop, your
          store is protected from being tracked by other users, ensuring that{" "}
          <br />
          your sales data remains confidential.
        </>
      ),
    },
  ];
  return (
    <div className="mx-3.5">
      <div className="max-w-[1292] mx-auto px-15 ">
        <div className="flex w-[77px] height-[28px] justify-center rounded-[57px] bg-[#F4F4F4] items-center gap-2.5">
          <h1 className="text-[#242424] text-[16px] font-medium leading-6">
            FAQ
          </h1>
          <span className="bg-[#242424] w-1.5 h-1.5 rounded-full inline-block"></span>
        </div>
        {/* Text */}
        <h1 className="text-[68px] mt-[16px] leading-[75px] font-normal w-[581.4px] h-[150px] font-chillax">
          Everything you <br /> need to know{" "}
        </h1>
        {/* Cards */}
        <div className="space-y-[32px] mt-[30px]">
          {data.map((item) => (
            <div className="bg-[#F4F4F4] rounded-[16px] px-[26.73px] pt-[24px] pb-[25px]">
              <div className="flex justify-between">
                <h1 className="font-medium text-[24px] leading-[32px] text-[#242424]">
                  {item.title}
                </h1>
                <img src={item.arrowImg} alt="" />
              </div>
              <p className="text-[16px] leading-[24px] text-[#242424] font-normal font-chillax pt-[16px]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default FAQ;
