import styles from "@/styles/Home.module.css";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState, useCallback } from "react";
import CardCampaign from "../CardCampaign";
import Error401 from "../error401";

const FILTERS = [
  { key: "OPEN", label: "Yuk Berdonasi" },
  { key: "INPROGRESS", label: "Campaign Berjalan" },
  { key: "FINISHED", label: "Campaign Selesai" },
];

const HomePage = () => {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [DataCamp, setDataCamp] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState("OPEN");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalPages, setTotalPages] = useState(1);

  const scrollRef = useRef(null);
  const isFetching = useRef(false);

  const fetchCampaigns = async (currentPage) => {
    if (isFetching.current || !hasMore) return;

    try {
      isFetching.current = true;
      setLoading(true);

      const token = localStorage.getItem("token");

      const queryParams = new URLSearchParams({
        campaign_status: selectedStatus,
        page: currentPage,
        per_page: 20,
      });

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}campaign/filter?${queryParams.toString()}`,
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : undefined,
          },
        }
      );

      if (response.status === 200) {
        const { body: newCampaigns, meta } = response.data;
        const { page: current, page_count } = meta;

        setTotalPages(page_count);

        setDataCamp((prev) => {
          const existingIds = new Set(prev.map((c) => c.id));
          const filtered = newCampaigns.filter((c) => !existingIds.has(c.id));
          return [...prev, ...filtered];
        });

        if (current >= page_count || newCampaigns.length === 0) {
          setHasMore(false);
        }
      }
    } catch (error) {
      if (error.response?.status === 401) {
        Error401(error, router);
      } else {
        console.error("Error fetching campaigns:", error);
      }
    } finally {
      setLoading(false);
      isFetching.current = false;
    }
  };

  // 🔥 SINGLE SOURCE FETCH
  useEffect(() => {
    if (page <= totalPages) {
      fetchCampaigns(page);
    }
  }, [page, selectedStatus]);

  // 🔥 SCROLL HANDLER
  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;

    if (
      scrollTop + clientHeight >= scrollHeight - 50 &&
      !loading &&
      hasMore
    ) {
      setPage((prev) => prev + 1);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;

    if (el) {
      el.addEventListener("scroll", handleScroll);
      return () => el.removeEventListener("scroll", handleScroll);
    }
  }, [loading, hasMore]);

  // 🔥 OPTIMIZED FILTER HANDLER
  const handleFilterChange = useCallback(
    (status) => {
      if (status === selectedStatus) return;

      setSelectedStatus(status);
      setDataCamp([]);
      setPage(1);
      setHasMore(true);
      setTotalPages(1);
    },
    [selectedStatus]
  );

  return (
    <div className="bg-white overflow-hidden">
      {/* MENU */}
      <div className="flex items-center justify-center px-6 my-2">
        <div className="bg-gray-100 rounded-xl py-2 w-full">
          <div className="flex justify-around gap-5 px-1 py-3 text-[12px] font-lato">
            <Link href={"/detonator"} className="grid gap-2 justify-items-center w-24">
              <div className={styles.iconMenu}>
                <Image src={"/icon/campaint.png"} width={30} height={30} alt="" />
              </div>
              <p className="text-gray-500">Relawan</p>
            </Link>

            <Link href={"/merchant"} className="grid gap-2 justify-items-center w-24">
              <div className={styles.iconMenu}>
                <Image src={"/img/icon/store.png"} width={30} height={30} alt="" />
              </div>
              <p className="text-gray-500">UMKM</p>
            </Link>

            <Link href={"/beneficiaries"} className="grid gap-2 justify-items-center w-24">
              <div className={styles.iconMenu}>
                <Image src={"/img/icon/icon_camp_terdekat.png"} width={30} height={30} alt="" />
              </div>
              <p className="text-gray-500">Makan Gratis</p>
            </Link>
          </div>
        </div>
      </div>

      {/* FILTER */}
      <div className="flex px-6 py-4 justify-between">
        {FILTERS.map((item) => (
          <div
            key={item.key}
            onClick={() => handleFilterChange(item.key)}
            className={`cursor-pointer text-center ${selectedStatus === item.key
                ? "text-primary border-b border-b-primary"
                : "text-gray-500"
              }`}
          >
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      {/* LIST */}
      {loading && page === 1 ? (
        <div className={styles.card}>
          {[...Array(4)].map((_, i) => (
            <div key={i} className={styles.loadingCard}>
              <div className={styles.shimmer}></div>
            </div>
          ))}
        </div>
      ) : (
        <div ref={scrollRef} className="overflow-auto h-screen px-1 pb-[400px]">
          {DataCamp.map((camp) => (
            <CardCampaign
              key={camp.id}
              from="home"
              to={`/campaign/${camp.id}`}
              img={`${process.env.NEXT_PUBLIC_URL_STORAGE}${camp.image_url}`}
              title={camp.event_name}
              address={camp.address}
              date={camp.event_date}
              status={camp.status}
              donation_target={camp.donation_target}
              donation_collected={camp.donation_collected}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;