import { Image, ImageKitProvider } from "@imagekit/react";
import { imageSources } from "~/components/Export";

export function Explore() {

  return (
    <main className="flex flex-col gap-30 max-sm:gap-8 pt-20 max-sm:pt-4 text-center items-center w-full px-12 max-sm:px-8 text-3xl max-sm:text-xl pb-30">
      <div>
        <h2>Explore Abba Products</h2>
      </div>
      <div className="w-full h-auto grid grid-cols-4 gap-4 max-sm:grid-cols-2">
        <ImageKitProvider urlEndpoint="https://ik.imagekit.io/0vdiefqc4/wolverine/">
          {imageSources.map((img, index) => (
            <div key={index}>
              <Image
                src={img.src}
                width={500}
                height={300}
                alt={`Image ${index + 1}`}
                className="h-86 max-sm:h-50 w-full object-cover "
              />
              <div className="pt-16 max-sm:pt-4 text-left pb-20 max-sm:pb-10">
                <p className="text-sm font-semibold text-gray-500 mt-2 single-line">
                  {img.name}
                </p>
                <p className="text-[18px] max-sm:text-[14px] font-semibold mt-2">₦ {img.price} NGN</p>
              </div>
            </div>
          ))}
        </ImageKitProvider>
      </div>
      <div>
        <button className="bg-black rounded-xl text-white px-8 py-4">
          Explore All Product
        </button>
      </div>
    </main>
  );
}
