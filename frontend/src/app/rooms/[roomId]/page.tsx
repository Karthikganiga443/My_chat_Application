import ChatArea from "@/app/rooms/[roomId]/components/ChatArea";
import LoadingSpinner from "@/components/LoadingSpinner";
import { Suspense } from "react";

export const metadata = {
  title: "Chatly | Enjoy Chat Room",
  description:
    "Discover public rooms or communities that match your interests. Join and chat in real-time with Chatly.",
};

const RoomPage = ({ params }: { params: Promise<{ roomId: string }> }) => {
  return (
    <>
      <Suspense fallback={<LoadingSpinner />}>
        <RoomContent params={params} />
      </Suspense>
    </>
  );
};

export default RoomPage;

const RoomContent = async ({ params }: RoomContentProps) => {
  const { roomId } = await params;

  return (
    <>
      {/* MAIN CHAT AREA */}
      <ChatArea conversationId={roomId} />
    </>
  );
};

interface RoomContentProps {
  params: Promise<{ roomId: string }>;
}
