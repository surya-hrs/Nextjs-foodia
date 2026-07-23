import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Head from "next/head"; // Tambahkan Head
import axios from "axios";
import Loading from "@/components/Loading";
import Error401 from "@/components/error401";

const Whatsapp = () => {
  const router = useRouter();
  const { camp } = router.query;
  const [dataCamp, setDataCamp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [urlDomain, setUrlDomain] = useState("");

  // Get campaign data
  const getCampaign = async () => {
    if (!camp) return;
    setLoading(true);

    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}campaign/fetch/${camp}`
      );
      setDataCamp(response.data.body);
    } catch (error) {
      Error401(error, router);
    } finally {
      setLoading(false);
    }
  };

  // Fetch campaign and set domain
  useEffect(() => {
    getCampaign();

    if (typeof window !== "undefined") {
      const domain = window.location.origin;
      setUrlDomain(domain);
    }
  }, [camp]);

  if (loading) {
    return <Loading />;
  }

  // Jika data campaign tidak ditemukan
  if (!dataCamp) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <p className="text-red-500">Data campaign tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <>
      {/* Head untuk Meta Tags */}
      <Head>
        <title>Foodia</title>
        <meta property="og:title" content={dataCamp.event_name} />
        <meta
          property="og:description"
          content={`Bersama Foodia, Yuk Berdonasi pada Campaign “${
            dataCamp?.event_name
          }” dengan Total ${dataCamp?.orders?.reduce(
            (total, order) => total + (order.qty || 0),
            0
          )} Paket Makanan.`}
        />
        <meta
          property="og:image"
          content={`${process.env.NEXT_PUBLIC_URL_STORAGE}${dataCamp?.image_url}`}
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${urlDomain}/campaign/${camp}`} />
      </Head>

      {/* Konten Halaman */}
      <div className="flex flex-col min-h-screen bg-white">
        <h1 className="text-center mt-12 text-xl font-bold">
          Jump to WhatsApp
        </h1>
        <p className="text-center text-sm mt-2">
          Bring Campaign Link with Message
        </p>

        {/* Gambar Campaign */}
        <div className="flex justify-center mt-3">
          <div className="w-full h-[195px] bg-gray-300 rounded-xl">
            <img
              src={`${process.env.NEXT_PUBLIC_URL_STORAGE}${dataCamp?.image_url}`}
              alt="Campaign Image"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        </div>

        {/* Deskripsi Campaign */}
        <div className="flex flex-col justify-center px-4 mt-5">
          <p className="mb-3">
            Bersama Foodia, Yuk Berdonasi pada Campaign{" "}
            <span className="font-bold">“{dataCamp?.event_name}”</span> dengan{" "}
            <span className="font-bold">
              Total{" "}
              {dataCamp?.orders?.reduce(
                (total, order) => total + (order.qty || 0),
                0
              )}{" "}
              Paket Makanan
            </span>{" "}
            yang akan diberikan.
          </p>
          <p className="mb-3">
            Mari bersama-sama menebar kebaikan, karena setiap kebaikan yang kita
            berikan akan kembali dalam bentuk keberkahan yang berlipat.
          </p>
          <p className="mb-1">Ayo berbagi pada halaman campaign berikut</p>
          <Link
            href={`${urlDomain}/campaign/${camp}`}
            className="mb-5 text-[#1D5882] no-underline"
          >
            {`${urlDomain}/campaign/${camp}`}
          </Link>
        </div>
      </div>
    </>
  );
};

export default Whatsapp;
