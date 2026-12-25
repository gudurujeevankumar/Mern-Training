import { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import RightSidebar from "./RightSidebar";
import PostCard from "./PostCard";
import Stories from "./Stories";

const DashboardHome = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchAllPosts = async () => {
      const token = JSON.parse(localStorage.getItem("JWT_TOKEN"));
      const { data } = await axiosInstance.get("/posts/allpost", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts([...data.userPost].reverse());
    };
    fetchAllPosts();
  }, []);

  const handlePostDeleted = (deletedId) => {
    setPosts((prev) => prev.filter((post) => post.id !== deletedId));
  };

  return (
    <main className="lg:ml-64 px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
      <div className="max-w-[1250px] mx-auto flex gap-8">
        <section className="w-full max-w-[720px] mx-auto xl:mx-0">
          <div className="mb-7">
            <h1 className="text-2xl font-bold text-white light:text-slate-900">
              Welcome to TimePass 👋
            </h1>
            <p className="text-sm text-slate-400 light:text-slate-500 mt-1">
              See what&apos;s happening in your community today.
            </p>
          </div>

          <Stories />

          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-slate-100 light:text-slate-800">
              Your Feed
            </h2>
            <button type="button" className="text-sm font-semibold text-purple-600">
              For you ▼
            </button>
          </div>

          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onPostDeleted={handlePostDeleted}
            />
          ))}

          <div className="text-center py-8">
            <p className="text-sm text-slate-400">You&apos;re all caught up! 💜</p>
          </div>
        </section>

        <RightSidebar />
      </div>
    </main>
  );
};

export default DashboardHome;
