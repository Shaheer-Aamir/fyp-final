import Link from "next/link";

const Hero = () => {
  return (
    <section className="animate-hero w-full h-[800px] relative mt-20">
      <div className="absolute top-0 bottom-0 left-0 right-0 flex justify-start items-center flex-col sm:flex-row text-left px-5 sm:px-20">
        <div className="max-w-xl">
          <h1 className="font-raleway mb-4 mt-3 text-[28px] sm:text-[36px] md:text-[42px] lg:text-[54px] font-extrabold text-white leading-tight">
            Your AI-Powered <br /> Kitchen Assistant 🍳
          </h1>
          <h2 className="text-[#eee] mb-8 text-[16px] sm:text-[18px] md:text-[20px]">
            Yummy AI helps you plan meals, discover recipes, and track nutrition — all in one smart assistant. Save time, eat better.
          </h2>
          <div className="flex gap-4 flex-wrap">
            <Link
              href="/recipe-generation"
              className="rounded-full bg-mainblue py-3 px-8 font-semibold text-grey-900 hover:bg-mainyellow transition-all"
            >
              🍽️ Try Now
            </Link>
            <Link
              href="/tutorial"
              className="rounded-full border border-white py-3 px-8 font-semibold text-white hover:bg-white hover:text-black transition-all"
            >
              🎬 Watch Tutorial
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
