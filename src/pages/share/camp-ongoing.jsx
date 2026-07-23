import React, { useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { toPng } from "html-to-image";
import Swal from "sweetalert2";

const CarouselPage = () => {
    const [imagePreviews, setImagePreviews] = useState([]);

    //prosess html to image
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

                        //proses kirim ke api
                        sendImagesToApi(previews);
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

    // Kirim gambar ke API
    const sendImagesToApi = async (images) => {
        try {
            console.log("Sending images to API:", images);

            const response = await fetch("https://your-external-api.com/upload", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    images: images.map(image => image.url)
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to send images to API");
            }

            const responseData = await response.json();
            console.log("Successfully sent images to API:", responseData);
        } catch (error) {
            console.error("Error sending images to API:", error);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-4">
            <h1 className="text-2xl font-bold mb-6">Carousel with Unique Cards</h1>

            {/* Carousel */}
            <Carousel
                showThumbs={false}
                infiniteLoop
                autoPlay
                interval={3000}
                showStatus={false}
                className="w-full max-w-md"
            >
                <div className="card flex flex-col items-center justify-between bg-white rounded-lg p-2 h-">
                    <img
                        src="https://api-foodia-staging.cmtdepok.xyz/storage/campaign/fc9da3ec-99ba-4752-8676-82cabe2a0904.jpeg"
                        alt="Card 1"
                        className="w-full h-[250px] object-cover rounded-md"
                    />
                    <h2 className="text-xl font-semibold mt-4">Card 1</h2>
                    <p className="text-sm text-gray-600 mt-2">
                        This is the unique description for Card 1.
                    </p>
                </div>

                <div className="card flex flex-col items-center justify-between bg-white rounded-lg p-2 h-">
                    <img
                        src="https://api-foodia-staging.cmtdepok.xyz/storage/campaign/fc9da3ec-99ba-4752-8676-82cabe2a0904.jpeg"
                        alt="Card 2"
                        className="w-full h-[250px] object-cover rounded-md"
                    />
                    <h2 className="text-xl font-semibold mt-4">Card 2</h2>
                    <p className="text-sm text-gray-600 mt-2">
                        This is the unique description for Card 2.
                    </p>
                </div>

                <div className="card flex flex-col items-center justify-between bg-white rounded-lg p-2 h-">
                    <img
                        src="https://api-foodia-staging.cmtdepok.xyz/storage/campaign/fc9da3ec-99ba-4752-8676-82cabe2a0904.jpeg"
                        alt="Card 3"
                        className="w-full h-[250px] object-cover rounded-md"
                    />
                    <h2 className="text-xl font-semibold mt-4">Card 3</h2>
                    <p className="text-sm text-gray-600 mt-2">
                        This is the unique description for Card 3.
                    </p>
                </div>
            </Carousel>

            <button
                onClick={handleSendContent}
                className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
                Kirim Konten
            </button>

            {/* Cek Preview convert images*/}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {imagePreviews.map((preview) => (
                    <div key={preview.id} className="flex justify-center">
                        <img
                            src={preview.url}
                            alt={`Card ${preview.id + 1}`}
                            className="max-w-full max-h-[400px] rounded-lg shadow-lg border border-gray-300 p-2"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CarouselPage;
