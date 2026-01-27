import logo from "../../assets/omnidropLogo.png";

const Footer = () => {
  const footerLinks = [
    {
      title: "PAGES",
      links: ["Features", "Pricing", "FAQs", "Affiliates"],
    },
    {
      title: "",
      links: ["Terms and conditions", "Privacy Policy"],
    },
    {
      title: "FOLLOW US ON",
      links: ["Twitter", "Instagram"],
    },
  ];

  return (
    <div className="bg-[#141414] w-full relative overflow-hidden pb-[26.97px] pt-35">
      <div className="max-w-292.25 mx-auto flex justify-between">
        <div>
          <img src={logo} alt="Omnidrop Logo" />
        </div>

        <div className="max-w-139 w-full flex justify-between">
          {footerLinks.map((section, index) => (
            <div key={index}>
              {section.title && (
                <h3 className="text-white text-[14px] font-medium leading-5">
                  {section.title}
                </h3>
              )}

              <ul className={`space-y-4 ${section.title ? "mt-5" : ""}`}>
                {section.links.map((item, i) => (
                  <li
                    key={i}
                    className="text-[16px] text-white font-normal leading-6 cursor-pointer"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Bottom Section*/}
      <div className="max-w-292.25 pt-12.75 mx-auto flex justify-between items-end relative z-10">
        <p className="text-white opacity-60 text-[16px] font-medium">
          © Copyright 2024 OMNIDROP HOLDING LLC, WY, US
        </p>
        <h1
          className="font-bold select-none pointer-events-none tracking-tighter"
          style={{
            fontSize: "136.77px",
            width: "646px",
            lineHeight: "1",
            background:
              "linear-gradient(to bottom, #222222 0%, rgba(34, 34, 34, 0.31) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Omnidrop
        </h1>
      </div>
    </div>
  );
};

export default Footer;
