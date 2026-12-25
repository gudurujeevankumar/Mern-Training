import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../../api/axiosInstance";

const EditPost = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const existingPost = state?.post;

  const [formData, setFormData] = useState({
    title: existingPost?.title || "",
    location: existingPost?.location || "",
    image: existingPost?.image || "",
    caption: Array.isArray(existingPost?.caption)
      ? existingPost.caption.join(" ")
      : existingPost?.caption || "",
  });

  useEffect(() => {
    if (existingPost) return;

    const fetchPost = async () => {
      try {
        const token = JSON.parse(localStorage.getItem("JWT_TOKEN"));
        const { data } = await axiosInstance.get("/posts/allpost", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const found = data.userPost?.find((p) => p.id === id);
        if (!found) {
          toast.error("Post not found", { position: "top-center" });
          navigate("/dashboard");
          return;
        }
        setFormData({
          title: found.title || "",
          location: found.location || "",
          image: found.image || "",
          caption: Array.isArray(found.caption)
            ? found.caption.join(" ")
            : found.caption || "",
        });
      } catch {
        toast.error("Failed to load post", { position: "top-center" });
        navigate("/dashboard");
      }
    };

    fetchPost();
  }, [existingPost, id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = JSON.parse(localStorage.getItem("JWT_TOKEN"));

    try {
      const { data } = await axiosInstance.put(
        `/posts/updatepost/${id}`,
        {
          ...formData,
          caption: formData.caption.split(/\s+/).filter(Boolean),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success(data.message, { position: "top-center" });
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update post", {
        position: "top-center",
      });
    }
  };

  return (
    <main className="lg:ml-64 px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
      <div className="max-w-xl mx-auto rounded-2xl border border-white/10 light:border-slate-200 bg-slate-900 light:bg-white p-6 sm:p-8 shadow-xl">
        <h2 className="text-2xl font-bold text-white light:text-slate-900 mb-6">
          Edit Post
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-300 light:text-slate-700 mb-1">
              Post Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-white/10 light:border-slate-200 bg-white/[0.04] light:bg-slate-50 px-4 py-3 text-sm text-slate-100 light:text-slate-900 outline-none focus:border-violet-400"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-300 light:text-slate-700 mb-1">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-white/10 light:border-slate-200 bg-white/[0.04] light:bg-slate-50 px-4 py-3 text-sm text-slate-100 light:text-slate-900 outline-none focus:border-violet-400"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-300 light:text-slate-700 mb-1">
              Image URL
            </label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-white/10 light:border-slate-200 bg-white/[0.04] light:bg-slate-50 px-4 py-3 text-sm text-slate-100 light:text-slate-900 outline-none focus:border-violet-400"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-300 light:text-slate-700 mb-1">
              Caption / Hashtags
            </label>
            <textarea
              rows={3}
              name="caption"
              value={formData.caption}
              onChange={handleChange}
              className="w-full rounded-xl border border-white/10 light:border-slate-200 bg-white/[0.04] light:bg-slate-50 px-4 py-3 text-sm text-slate-100 light:text-slate-900 outline-none focus:border-violet-400 resize-none"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="w-1/3 rounded-xl border border-white/15 light:border-slate-200 py-3 text-sm font-semibold text-slate-300 light:text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-2/3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 text-sm font-semibold text-white"
            >
              Update Post
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default EditPost;
