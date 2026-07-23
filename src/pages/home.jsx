import BottomNav from "@/components/BottomNav";
import HomePage from "@/components/page/HomePage";
import { Inter } from "next/font/google";
import { useEffect } from "react";

const inter = Inter({ subsets: ["latin"] });

export default function PageHome() {
  const CLIENT_ID = "sbawanp1jmoklhdoeh";
  const CLIENT_SECRET = "W8ONFbNIEt2sRZ18YO6yDbKhbwDOqYiA";
  const REDIRECT_URI = "http://localhost:3000/home";

  async function handler(req, res) {
    const { code } = req.query;

    if (!code) {
      return res
        .status(400)
        .json({ error: "Missing code in callback request" });
    }

    try {
      // Exchange authorization code for access token
      const tokenResponse = await axios.post(
        "https://open-api.tiktok.com/oauth/access_token/",
        {
          client_key: CLIENT_ID,
          client_secret: CLIENT_SECRET,
          code: code,
          grant_type: "authorization_code",
          redirect_uri: REDIRECT_URI,
        }
      );

      const { access_token, open_id } = tokenResponse.data.data;

      // Fetch user information using the access token
      const userInfoResponse = await axios.get(
        "https://open-api.tiktok.com/oauth/userinfo/",
        {
          params: {
            access_token: access_token,
            open_id: open_id,
          },
        }
      );

      // You can now save the user info in a session, send it to the frontend, etc.
      return res.status(200).json(userInfoResponse.data);
    } catch (error) {
      console.error("Error during OAuth callback", error);
      return res
        .status(500)
        .json({ error: "Failed to fetch access token or user info" });
    }
  }

  useEffect(() => {
    // handler(req, res);
  }, []);

  return (
    <>
      <div className="container mx-auto h-screen max-w-480 bg-white flex flex-col">
        {/* <Hero /> */}
        <HomePage />
        {/* <HomePage /> */}
      </div>
      <BottomNav />
    </>
  );
}
