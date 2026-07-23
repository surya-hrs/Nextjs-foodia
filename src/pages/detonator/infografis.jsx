import { useState } from "react";
import Header from "@/components/Header";
import { IconCalendarMonth, IconUpload } from "@tabler/icons-react";

const Infografis = () => {
    const [dateRange, setDateRange] = useState({ start: "", end: "" });
    const [logoFile, setLogoFile] = useState(null);
    const [bannerFile, setBannerFile] = useState(null);
    const [description, setDescription] = useState("");

    const handleDateChange = (e) => {
        const { name, value } = e.target;
        setDateRange((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e, type) => {
        const file = e.target.files[0];
        if (type === "logo") setLogoFile(file);
        if (type === "banner") setBannerFile(file);
    };

    const handleDescriptionChange = (e) => {
        const { value } = e.target;
        if (value.length <= 200) {
            setDescription(value);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Data:", {
            dateRange,
            logoFile,
            bannerFile,
            description,
        });
        alert("Laporan berhasil dikirim!");
    };

    return (
        <main className="my-0 mx-auto min-h-full mobile-w">
            <Header title="Infografis" />
            <div className="my-0 mx-auto min-h-screen max-w-480 overflow-x-hidden bg-white text-black flex flex-col">
                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col justify-center mt-14 px-[15px]"
                >
                    <div className="my-[40px] flex flex-col justify-center items-center">
                        <h1 className="text-[18px]  font-bold ">
                            Buat Infografis Aktivitasmu
                        </h1>
                        <hr className="border-t-2 border-gray-300 mb-[32px] w-[264px]" />
                    </div>

                    {/* Rentang Tanggal */}
                    <div className="mb-[32px]">
                        <p className="mb-1">Masukkan rentang tanggal kegiatanmu</p>
                        <div className="flex justify-between items-center space-x-1">
                            <div className="flex items-center p-4 bg-gray-100 text-gray-400 text-sm rounded-lg w-[150px]">
                                <input
                                    value={dateRange.start}
                                    name="start"
                                    type="date"
                                    onChange={handleDateChange}
                                    className="text-black w-full bg-transparent"
                                    required
                                />
                                <IconCalendarMonth />
                            </div>
                            <p>-</p>
                            <div className="flex items-center p-4 bg-gray-100 text-gray-400 text-sm rounded-lg w-[150px]">
                                <input
                                    value={dateRange.end}
                                    name="end"
                                    type="date"
                                    onChange={handleDateChange}
                                    className="text-black w-full bg-transparent"
                                    required
                                />
                                <IconCalendarMonth />
                            </div>
                        </div>
                    </div>

                    {/* Upload Logo */}
                    <div className="mb-[32px]">
                        <p className="mb-1">Upload Logo Organisasi (Opsional)</p>
                        <label
                            htmlFor="upload_logo"
                            className="flex items-center justify-between p-4 bg-gray-100 text-gray-400 text-sm rounded-lg w-full h-[54px]"
                        >
                            <input
                                type="file"
                                id="upload_logo"
                                onChange={(e) => handleFileChange(e, "logo")}
                                className="hidden"
                            />
                            <p>{logoFile ? logoFile.name : "Upload Logo"}</p>
                            <IconUpload />
                        </label>
                    </div>

                    {/* Upload Banner */}
                    <div className="mb-[32px]">
                        <p className="mb-1">Upload Banner (Opsional)</p>
                        <label
                            htmlFor="upload_banner"
                            className="flex items-center justify-between p-4 bg-gray-100 text-gray-400 text-sm rounded-lg w-full h-[54px]"
                        >
                            <input
                                type="file"
                                id="upload_banner"
                                onChange={(e) => handleFileChange(e, "banner")}
                                className="hidden"
                            />
                            <p>{bannerFile ? bannerFile.name : "Upload Banner"}</p>
                            <IconUpload />
                        </label>
                    </div>

                    {/* Input Textarea */}
                    <div className="mb-[32px]">
                        <p className="mb-1">Deskripsi Kegiatan</p>
                        <textarea
                            value={description}
                            onChange={handleDescriptionChange}
                            className="p-4 bg-gray-100 text-black text-sm rounded-lg w-full h-[100px] resize-none"
                            placeholder="Tulis deskripsi kegiatanmu di sini..."
                            maxLength="200"
                            required
                        />
                        <p className="text-left text-sm text-[#1D5882] font-semibold mt-1">
                            {description.length}/200 kata
                        </p>
                    </div>

                    {/* Tombol Kirim */}
                    <p className="text-center italic text-[10px] text-primary font-semibold mt-[32px]">Laporan Infografis Kegiatan akan dikirim ke email anda</p>
                    <button
                        type="submit"
                        className="p-4 m-2 bg-primary text-white rounded-lg font-semibold text-center"
                    >
                        Kirim Laporan
                    </button>
                </form>
            </div>
        </main>
    );
};

export default Infografis;
