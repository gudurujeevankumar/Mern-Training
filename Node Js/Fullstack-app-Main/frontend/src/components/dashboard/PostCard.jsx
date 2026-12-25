import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axiosInstance";
import {
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Pencil,
  Send,
  Trash2,
} from "lucide-react";
import { toast } from "react-toastify";

const PostCard = ({ post, onPostDeleted }) => {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const handleEdit = () => {
    setShowMenu(false);
    navigate(`/dashboard/editpost/${post.id}`, { state: { post } });
  };

  const handleDelete = async () => {
    setShowMenu(false);
    const confirmed = window.confirm("Are you sure you want to delete this post?");
    if (!confirmed) return;

    const token = JSON.parse(localStorage.getItem("JWT_TOKEN"));
    try {
      const { data } = await axiosInstance.delete(
        `/posts/deletepost/${post.id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success(data.message, { position: "top-center" });
      onPostDeleted(post.id);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete post", {
        position: "top-center",
      });
    }
  };

  return (
    <article className="bg-slate-900 light:bg-white rounded-2xl border border-white/10 light:border-slate-100 mb-6 overflow-hidden">
      {/* Post Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <img
            src={
              post.user_profile ||
              post.avatar ||
              "https://i.pravatar.cc/150?img=12"
            }
            alt={post.username}
            className="w-11 h-11 rounded-full object-cover"
          />

          <div>
            <h3 className="text-sm font-bold text-slate-100 light:text-slate-800">
              {post.username}
            </h3>
            <p className="text-xs text-slate-400">{post.location}</p>
          </div>
        </div>

        {/* 3-Dots Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowMenu((prev) => !prev)}
            className="text-slate-400 hover:text-cyan-300 light:hover:text-purple-600 p-1 cursor-pointer"
          >
            <MoreHorizontal size={23} />
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 w-36 rounded-xl border border-white/10 light:border-slate-200 bg-slate-950 light:bg-white shadow-lg py-1 z-10">
              <button
                type="button"
                onClick={handleEdit}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-200 light:text-slate-700 hover:bg-white/10 light:hover:bg-slate-100 cursor-pointer"
              >
                <Pencil size={15} />
                Edit
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-rose-400 light:text-rose-600 hover:bg-rose-500/10 cursor-pointer"
              >
                <Trash2 size={15} />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Post Image */}
      <div className="bg-slate-800 light:bg-slate-100">
        <img
          src={post.image}
          alt={post.title || "Post"}
          className="w-full aspect-square object-cover"
        />
      </div>

      {/* Post Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-5">
            <button
              type="button"
              className="text-slate-300 light:text-slate-700 hover:text-pink-500 transition"
            >
              <Heart size={24} />
            </button>

            <button
              type="button"
              className="text-slate-300 light:text-slate-700 hover:text-cyan-300 light:hover:text-purple-600"
            >
              <MessageCircle size={24} />
            </button>

            <button
              type="button"
              className="text-slate-300 light:text-slate-700 hover:text-cyan-300 light:hover:text-purple-600"
            >
              <Send size={23} />
            </button>
          </div>

          <button
            type="button"
            className="text-slate-300 light:text-slate-700 hover:text-cyan-300 light:hover:text-purple-600"
          >
            <Bookmark size={23} />
          </button>
        </div>

        <p className="text-sm font-bold text-slate-100 light:text-slate-800 mb-2">
          {post.likes || 0} likes
        </p>

        {post.title && (
          <p className="text-sm font-semibold text-white light:text-slate-900 mb-1">
            {post.title}
          </p>
        )}

        <p className="text-sm text-slate-300 light:text-slate-700">
          <span className="font-bold mr-2">{post.username}</span>
          {Array.isArray(post.caption)
            ? post.caption.join(" ")
            : post.caption}
        </p>

        {/* Add Comment */}
        <div className="flex items-center gap-3 mt-4 pt-3 border-t border-white/10 light:border-slate-100">
          <input
            type="text"
            placeholder="Add a comment..."
            className="flex-1 text-sm outline-none bg-transparent text-slate-100 light:text-slate-900 placeholder:text-slate-500"
          />
          <button type="button" className="text-sm font-semibold text-purple-600">
            Post
          </button>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
