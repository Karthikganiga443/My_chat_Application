import PlaceholderBox from "@/components/PlaceholderBox";

export const metadata = {
  title: "Chatly | Explore Chat Rooms",
  description:
    "Discover public rooms or communities that match your interests. Join and chat in real-time with Chatly.",
  keywords: [
    "chatly chat application",
    "Ratul Anjum",
    "chat rooms",
    "community chat",
    "online chat",
    "group messaging",
  ],
  openGraph: {
    type: "website",
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/rooms`,
    title: "Chatly Chat Application | Explore Rooms",
    description:
      "Discover public rooms and communities on Chatly chat application. Join conversations, meet new people, and chat in real-time effortlessly.",
    siteName: "Chatly",
  },
  twitter: {
    card: "summary",
    title: "Chatly Chat Application | Explore Rooms",
    description:
      "Discover public rooms and communities on Chatly chat application. Join conversations, meet new people, and chat in real-time effortlessly.",
    site: "@yourtwitterhandle",
  },
};

const RoomsPage = () => {
  return <PlaceholderBox />;
};

export default RoomsPage;
