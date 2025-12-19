import heroImg from "../../assets/hero-img.png";

export function HeroSection() {
  return (
    <div>
      <main className="w-full pt-20">
        <div className="h-screen max-sm:hidden">
          <img
            src={heroImg}
            alt="hero-img"
            width={500}
            height={500}
            className="w-full"
          />
        </div>

      </main>
    </div>
  );
}
