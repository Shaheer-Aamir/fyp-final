import Link from "next/link";
const CTA = () => {
  return (
    <div className="w-full mt-20 flex justify-center items-center font-raleway">
      <div className="md:w-[85%] w-full h-[70vh] shadow-lg shadow-[#e7b231] text-white rounded-3xl flex flex-col justify-center items-center bg-[url('/img/cta-bg-1.png')] bg-cover bg-no-repeat bg-center relative animate-orbit">
        <section className="flex flex-col items-center">
          <h1 className="bg-[linear-gradient(45deg,#e7b231,#e7b231,#e7b231)] text-transparent bg-clip-text text-[70px] font-bold">
            Try Now
          </h1>
          <p className="text-xl font-semibold w-[50%] md:w-full text-center">
            Get your Personal Kitchen Assistant with just one click away!
          </p>
        </section>

        <Link
          href="https://calendly.com/shaheeraamir/free-consultation-call"
          target="_blank"
          className="mt-5 py-2 px-5 text-lg font-semibold hover:bg-lightyellow transition-all ease-in-out rounded-full bg-mainblue"
        >
          Learn More
        </Link>
      </div>
    </div>
  );
};

export default CTA;
