import React, { useEffect } from 'react'
import { useState } from 'react';
import { useParams } from 'react-router'
import useAuthUser from '../hooks/useAuthUser';
import { useQuery } from '@tanstack/react-query';
import "stream-chat-react/dist/css/v2/index.css";


import {
  Chat,
  Channel,
  ChannelHeader,
  MessageInput,
  MessageList,
  Thread,
  Window,
} from 'stream-chat-react';
import { StreamChat } from 'stream-chat';
import toast from 'react-hot-toast';
import ChatLoader from '../components/ChatLoader';
import { getStreamToken } from '../lib/api';
import CallButton from '../components/CallButton';
import useThemeStore from '../store/useThemeStore';
import { THEMES } from '../constants';
const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;
import { useAppStore } from "../store/useAppStore";





const Chatpage = () => {
  const { id: targetUserId } = useParams();
  const { theme, setTheme } = useThemeStore();
  const { setCurrentPage } = useAppStore();

  useEffect(() => {
    setCurrentPage("Chat");
  }, []);

  const [chatClient, setChatClient] = useState(null);
  const [channel, setChannel] = useState(null);
  const [loading, setLoading] = useState(true);
  const { authUser } = useAuthUser();
  const { data: tokenData } = useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    enabled: !!authUser,//this will only run when authuser is present


  });
  useEffect(() => {
    const initChat = async () => {
      if (!tokenData?.token || !authUser) return;
      try {
        console.log("Initializing stream chat client....");
        const client = StreamChat.getInstance(STREAM_API_KEY);
        await client.connectUser({
          id: authUser._id,
          name: authUser.fullName,
          image: authUser.profilePic,
        }, tokenData.token);
        const channelId = [authUser._id, targetUserId].sort().join("-");
        const currChannel = client.channel("messaging", channelId, {
          members: [authUser._id, targetUserId],
        });
        await currChannel.watch();
        setChatClient(client);
        setChannel(currChannel);

      } catch (error) {

        console.error(error);
        toast.error("Could not Connect to chat.Please try again later.");

      }
      finally {
        setLoading(false);
      }

    }
    initChat();
  }, [tokenData, authUser, targetUserId]);

  const handleVideoCall = () => {
    if (channel) {
      const callUrl = `${window.location.origin}/call/${channel.id}}`;
      channel.sendMessage({
        text: `I've Started a Video call. join me here :${callUrl}`,
      });
      toast.success("Video Call link sent Successfully!");
    }


  }

  if (loading || !chatClient || !channel) return <ChatLoader />;






  return (
    <div className="h-[93vh]" >
      <Chat client={chatClient} theme={`messaging ${theme || "light"}`}>
        <Channel channel={channel}>
          <div className="w-full relative">
            <CallButton handleVideoCall={handleVideoCall} />
            <Window>
              <ChannelHeader />
              <MessageList />
              <MessageInput focus />
            </Window>
          </div>
          <Thread />
        </Channel>
      </Chat>
    </div>
  );
}

export default Chatpage
