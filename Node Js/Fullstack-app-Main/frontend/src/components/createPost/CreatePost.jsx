import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axiosInstance from "../../api/axiosInstance";

const CreatePost = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    image: "",
  });
  const [captionInput, setCaptionInput] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = JSON.parse(localStorage.getItem("JWT_TOKEN"));

    const postData = {
      ...formData,
      caption: captionInput.split(/\s+/).filter(Boolean),
    };

    try {
      const { data } = await axiosInstance.post(
        "/posts/createpost",
        postData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(data.message, { position: "top-center" });
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to post", {
        position: "top-center",
      });
    }
  };

  return (
    <main className="lg:ml-64 px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-8">
      <div className="max-w-xl mx-auto rounded-2xl border border-white/10 light:border-slate-200 bg-slate-900 light:bg-white p-6 sm:p-8 shadow-xl">
        <h2 className="text-2xl font-bold text-white light:text-slate-900 mb-6">
          Create New Post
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
              placeholder="Enter post title"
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
              placeholder="Enter location"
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
              placeholder="Paste image URL"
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
              value={captionInput}
              onChange={(e) => setCaptionInput(e.target.value)}
              placeholder="#Goa #Beach #Friends"
              required
              className="w-full rounded-xl border border-white/10 light:border-slate-200 bg-white/[0.04] light:bg-slate-50 px-4 py-3 text-sm text-slate-100 light:text-slate-900 outline-none focus:border-violet-400 resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 text-sm font-semibold text-white"
          >
            Share Post
          </button>
        </form>
      </div>
    </main>
  );
};

export default CreatePost;

