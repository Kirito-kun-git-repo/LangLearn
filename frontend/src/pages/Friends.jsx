import React, { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getUserFriends } from '../lib/api';
import FriendCard from '../components/FriendCard';
import NoFriendsFound from '../components/NoFriendsFound';
import { useAppStore } from '../store/useAppStore';



const Friends = () => {
  const queryClient = useQueryClient();
  const { data: friends = [], isLoading: loadingFriends } = useQuery({
    queryKey: ['allFriends'],
    queryFn: getUserFriends,
  });
  const { setCurrentPage } = useAppStore();

  useEffect(() => {
    setCurrentPage("Friends");
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto space-y-10">
        {/* Header */}
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-center sm:text-left">
          Your Friends
        </h2>

        {/* Friends Section */}
        {loadingFriends ? (
          <div className="flex justify-center py-12">
            <span className="loading loading-spinner loading-lg" />
          </div>
        ) : friends.length === 0 ? (
          <NoFriendsFound />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {friends.map((friend) => (
              <div
                key={friend._id}
                className="p-4 sm:p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <FriendCard friend={friend} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Friends;
