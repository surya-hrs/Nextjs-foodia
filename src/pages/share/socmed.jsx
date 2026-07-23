import Header from "@/components/Header";
import {
  IconCircle0Filled,
  IconCircleDotFilled,
  IconCircleFilled,
  IconMapPin,
} from "@tabler/icons-react";
import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import Swal from "sweetalert2";

const Share2Socmed = () => {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [imagePreviews, setImagePreviews] = useState([]);

  const handleSendContent = () => {
    // get semua class card
    const cardElements = document.querySelectorAll(".card");
    const previews = [];

    // Proses hanya 3 card pertama
    const cardsToProcess = cardElements.length > 3 ? Array.from(cardElements).slice(0, 3) : Array.from(cardElements);

    cardsToProcess.forEach((card, index) => {
      toPng(card)
        .then((dataUrl) => {
          console.log(`Card ${index + 1} converted to image:`, dataUrl);
          // Simpan URL di state
          previews.push({ id: index, url: dataUrl });

          // Update state setelah semua card selesai diproses
          if (previews.length === cardsToProcess.length) {
            setImagePreviews(previews);
            console.log(imagePreviews);


            //proses kirim ke api
            // sendImagesToApi(previews);
          }
        })
        .catch((err) => {
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Isi konten gambar belum ter-load mohon tunggu',
            confirmButtonText: 'OK',
          });
        });
    });
  };

  // Number of cards
  const TOTAL_CARDS = 3;

  // Handle scroll position
  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const cardWidth = 350 + 12; // Card width (w-[350px]) + gap (12px)
      const index = Math.round(scrollLeft / cardWidth);
      setActiveIndex(index);
    }
  };

  const scrollToCard = (index) => {
    if (scrollRef.current) {
      const cardWidth = 300 + 12; // Card width (w-[300px]) + gap (12px)
      const scrollPosition = index * cardWidth;

      scrollRef.current.scrollTo({
        left: scrollPosition,
        behavior: "smooth", // Smooth scrolling
      });

      setActiveIndex(index); // Update the active index
    }
  };

  const Card1 = () => {
    return (
      <div
        // key={index}
        className="card shadow-md h-[400px] w-[300px] rounded-[20px] flex flex-col justify-between items-start pb-2 flex-shrink-0"
      >
        <img
          src={`/img/card/rectangle_70.png`}
          alt="Food"
          className="rounded-t-[20px] rounded-b-lg"
          style={{ width: "100%", height: "70%", objectFit: "cover" }}
        />
        <div className="text-center flex flex-col items-center justify-center w-full">
          <p className="font-bold text-lg m-0">Jumat Berkah</p>
          <p className="m-0">Jumat Berkah</p>
        </div>
        <p className="text-black border-t-2 w-[90%] text-center pt-2 ml-[14px] text-xs flex items-center gap-2">
          <IconMapPin color="red" />
          Jl.Pangeran Onigiri
        </p>
      </div>
    );
  };

  const Card2 = () => {
    return (
      <div
        // key={index}
        className="card shadow-md h-[400px] w-[300px] rounded-[20px] flex flex-col items-start pb-2 flex-shrink-0"
      >
        <img
          src={`/img/LogoFoodia.png`}
          alt="Food"
          className="rounded-lg p-2"
          style={{
            width: "75px",
            objectFit: "cover",
            position: "relative",
          }}
        />
        <div className="text-center flex flex-col items-center justify-center w-full bg-primary py-3 gap-1 text-white">
          <p className="font-light text-xs">Tentang Kegiatan</p>
          <p className="font-bold text-xl m-0">Jumat Berkah</p>
          <hr className="w-[80%]" />
          <p className="text-xs">11 Oktober 2024 11:00 WIB</p>
        </div>
        <div className="flex flex-row w-full justify-between p-3 px-5 items-start">
          <div className="flex flex-col items-center">
            <p className="text-xs font-semibold">Donasi Terkumpul</p>
            <p className="text-red-600 text-lg font-bold">Rp 240.000</p>
            <p className="text-[10px] italic">per 10 Okt 2024 15:00 WIB</p>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-xs font-semibold">Target Donasi</p>
            <p className="text-primary text-lg font-bold">Rp 300.000</p>
          </div>
        </div>

        <hr className="w-full border-b-2" />

        <div className="flex flex-row w-full justify-between p-3 pl-9 pr-6 items-start">
          <div className="flex flex-col items-center">
            <p className="text-xs font-semibold">Total UMKM</p>
            <p className="text-black text-lg font-bold">1</p>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-xs font-semibold">Total Makanan</p>
            <p className="text-black text-lg font-bold">18</p>
          </div>
        </div>

        <hr className="w-full border-b-2" />

        <div className="flex flex-row w-full p-3 pl-5 gap-7 items-center">
          <p className="text-[15px] font-semibold">Menu</p>
          <div className="flex flex-col items-start">
            <p className="text-xs font-semibold">1. Ketoprak Hardja</p>
            <p className="text-black text-[11px] flex flex-row items-center gap-3 pl-2">
              <IconCircleFilled size={8} /> Ketoprak Tanpa Telur : 18 Porsi
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="h-screen bg-white">
      <Header title="Pratinjau" />
      <div className="pt-28 flex justify-center flex-col items-center gap-2">
        <p className="text-black text-xl border-b-2 w-[80%] text-center pb-1 font-bold">
          Konten Posting
        </p>
        <div className="flex flex-col items-center">
          <div
            className="scrollbar-hide flex flex-row overflow-x-auto gap-3 p-3 max-w-[350px]"
            ref={scrollRef}
            onScroll={handleScroll}
          >
            {/* {[...Array(TOTAL_CARDS)].map((_, index) => ( */}
            <Card1 />

            <Card2 />

            <div
              // key={index}

              className="card shadow-md h-[400px] w-[300px] rounded-[20px] flex flex-col justify-between items-start pb-2 flex-shrink-0"
            >
              <img
                src={`/img/card/rectangle_70.png`}
                alt="Food"
                className="rounded-t-[20px] rounded-b-lg"
                style={{ width: "100%", height: "70%", objectFit: "cover" }}
              />
              <div className="text-center flex flex-col items-center justify-center w-full">
                <p className="font-bold text-lg m-0">Jumat Berkah</p>
                <p className="m-0">Jumat Berkah</p>
              </div>
              <p className="text-black border-t-2 w-[90%] text-center pt-2 ml-[14px] text-xs flex items-center gap-2">
                <IconMapPin color="red" />
                Jl.Pangeran Onigiri
              </p>
            </div>
            {/* ))} */}
          </div>
          {/* Dotted Pagination */}
          <div className="flex flex-row gap-[3px]">
            {[...Array(TOTAL_CARDS)].map((_, index) => (
              <IconCircleFilled
                onClick={() => scrollToCard(index)}
                key={index}
                size={13}
                className={`cursor-pointer
                  ${index === activeIndex ? "text-[#6B4EFF]" : "text-gray-400"
                  }`}
              />
            ))}
          </div>
        </div>
        <button onClick={handleSendContent} className="bg-primary text-white w-[240px] h-[51px] font-bold rounded-[15px] mt-4">
          Kirim Konten
        </button>
      </div>

    </div>
  );
};

export default Share2Socmed;
