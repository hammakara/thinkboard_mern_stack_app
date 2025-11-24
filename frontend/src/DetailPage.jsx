import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import api from "./lib/axios";
import { ArrowLeftIcon, Loader2, LoaderIcon, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

export default function DetailPage() {
  const [note, setNote] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/api/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchNote();
  }, [id]);
  console.log(note);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10" />
      </div>
    );
  }
  const handleDelete = async () => {
    if (!window.confirm("Are you sure  to delete this note")) return;

    try {
      await api.delete(`/api/notes/${id}`);
      toast.success("Note deleted successfully!");
      navigate("/");
    } catch (error) {
      toast.error("Error to delete note");
      console.error("Error Deleting Note", error);
    }
  };
  const handleSave = async() => {
    if (!note.title.trim() || !note.content.trim()) {
      toast.error("Please  add a title and a content");
      return;
    }
    setSaving(true);

    try {
      await api.put(`/api/notes/${id}`,note)
      toast.success("Note update sucesssfully!")
      
    } catch (error) {
      console.error("Error to update note",error)
      toast.error("Error update Note")
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="min-h-screen bg-base-200">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center">
          <Link to={"/"} className="btn btn-ghost">
            <ArrowLeftIcon className="w-5 h-5" />
            Back to notes
          </Link>
          <button className="btn btn-error btn-outline" onClick={handleDelete}>
            <Trash2 className="h-5 w-5" />
            Delete Note
          </button>
        </div>
        <div className="card bg-base-100 mt-4">
          <div className="card-body">
            <div className="form-control w-full mb-4">
              <label className="label">
                <span className="label-text">Title</span>
              </label>
              <input
                type="text"
                placeholder="Note Title"
                className="input input-bordered w-full"
                value={note.title}
                onChange={(e) => setNote({ ...note, title: e.target.value })}
              />
            </div>
            <div className="form-control w-full mb-4">
              <label className="label">
                <span className="label-text">Content</span>
              </label>
              <textarea
                className="textarea mt-3 textarea-bordered h-32 w-full"
                placeholder="Content Note"
                value={note.content}
                onChange={(e) => setNote({ ...note, content: e.target.value })}
              ></textarea>
            </div>
            <div className="card-action justify-end">
              <button
                className="btn btn-primary"
                disabled={saving}
                onClick={handleSave}
              >
                {saving ? (
                  <LoaderIcon className="animate-spin size-4" />
                ) : (
                  "Save Change"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
