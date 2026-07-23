import styles from "@/styles/Campaign.module.css";
import { IconCaretDown, IconCaretUp } from "@tabler/icons-react";
import moment from "moment";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Modal from 'react-modal';
import { Carousel } from "react-responsive-carousel";
import 'react-responsive-carousel/lib/styles/carousel.min.css';

const CardReport = ({ data }) => {
  const router = useRouter();
  const { id } = router.query;
  const [showFullText, setShowFullText] = useState(false);
  const [buttonStatus, setButtonStatus] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const toggleReadMore = () => {
    setShowFullText((prevShowFullText) => !prevShowFullText);
  };

  useEffect(() => {
    const id_detonator = localStorage.getItem("id");
    const role = localStorage.getItem("role");
    if (data.order == null) {
      setButtonStatus(false);
    } else {
      if (data.order.is_rating) {
        setButtonStatus(false);
      } else {
        if (role === "detonator") {
          if (data.campaign.detonator_id === parseInt(id_detonator)) {
            setButtonStatus(true);
          }
        } else {
          setButtonStatus(false);
        }
      }
    }
  }, [data]);

  const hendleButton = () => {
    const role = localStorage.getItem("role");
    const id_detonator = localStorage.getItem("id");
    if (data.order == null) return;
    if (data.order.is_rating) return;
    if (role === "detonator" && data.campaign.detonator_id === parseInt(id_detonator)) {
      router.push(`/detonator/reportfood/${data.order.id}`);
    }
  };

  const openModal = (index) => {
    setCurrentImageIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <div
        className={`block m-2 bg-white rounded-lg hover:shadow-md border bg-blue-100 ${buttonStatus ? "cursor-pointer" : ""}`}
      >
        <div className="flex p-2">
          <div className="w-1/3 mr-4">
            <div className="flex flex-col items-center">
              <img
                onClick={() => openModal(0)}
                src={`${process.env.NEXT_PUBLIC_URL_STORAGE}${data.images[0]?.image_url}`}
                className={`rounded-lg object-cover ${styles.img_card}`}
                alt="Main Image"
              />
              <div className="flex space-x-2 mt-2">
                {data.images.map((image, index) => (
                  index !== 0 && (
                    <img
                      key={index}
                      onClick={() => openModal(index)}
                      src={`${process.env.NEXT_PUBLIC_URL_STORAGE}${image.image_url}`}
                      className="rounded-lg object-cover h-6 w-6"
                      alt={`Thumbnail ${index + 1}`}
                    />
                  )
                ))}
              </div>
            </div>
          </div>
          <div className="w-full">
            <div className="flex justify-between items-center">
              <h5 className="mb-1 text-sm font-bold tracking-tight text-gray-900 capitalize">
                {data.order ? data.order.merchant_product.name : data.title}
              </h5>
              {data.order && data.order.is_rating && (
                <div className="h-4 p-2 bg-primary text-white rounded flex items-center justify-center">
                  <p className="text-xs">Completed</p>
                </div>
              )}
            </div>
            <p className="mb-1 text-sm font-bold tracking-tight text-gray-900">
              {data.order ? data.order.merchant.merchant_name : ""}
            </p>
            <p className="text-xs text-gray-900">
              {moment(data.created_at).add(7, 'hours').format('DD/MM/YYYY HH:mm')}
            </p>
            <p className={`font-normal text-gray-700 text-xs ${showFullText ? "" : styles.report_truncate}`}>
              {data.description}
            </p>
            <div className="bg-white hover:bg-gray-100 w-full grid place-content-center rounded-sm text-primary text-xs mt-2">
              <button className="flex items-center" onClick={toggleReadMore}>
                {showFullText ? (
                  <>
                    Lebih Sedikit <IconCaretUp size={20} />
                  </>
                ) : (
                  <>
                    Selengkapnya <IconCaretDown size={20} />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for Image Carousel */}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={closeModal}
        contentLabel="Image Carousel"
        className="fixed inset-0 flex items-center justify-center p-4 bg-white rounded-lg shadow-lg outline-none max-w-4xl mx-auto"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50"
      >
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-full focus:outline-none z-10"
          onClick={closeModal}
        >
          Close
        </button>

        {/* Carousel */}
        <Carousel selectedItem={currentImageIndex} className="w-full h-full">
          {data.images.map((image, index) => (
            <div key={index} className="flex justify-center items-center">
              <img
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                src={`${process.env.NEXT_PUBLIC_URL_STORAGE}${image.image_url}`}
                alt={`Captured ${index + 1}`}
              />
            </div>
          ))}
        </Carousel>
      </Modal>



    </>
  );
};

export default CardReport;
