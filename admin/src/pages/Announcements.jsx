import { useState, useEffect } from "react";
import { announcementApi } from "../api/announcement.api";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Card } from "../components/ui/Card";
import { Modal } from "../components/ui/Modal";
import { Badge } from "../components/ui/Badge";
import { Spinner } from "../components/ui/Spinner";
import { Plus, Edit2, Eye } from "lucide-react";
import toast from "react-hot-toast";

export function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "general",
    targetAudience: "all",
  });

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const loadAnnouncements = async () => {
    try {
      const res = await announcementApi.getAnnouncements();
      setAnnouncements(res.announcements || []);
    } catch (error) {
      toast.error("Failed to load announcements");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await announcementApi.updateAnnouncement(formData.id, formData);
        toast.success("Announcement updated");
      } else {
        await announcementApi.createAnnouncement(formData);
        toast.success("Announcement created");
      }
      setShowModal(false);
      setFormData({
        title: "",
        content: "",
        category: "general",
        targetAudience: "all",
      });
      setIsEditing(false);
      loadAnnouncements();
    } catch (error) {
      toast.error("Failed to save announcement");
    }
  };

  const handleToggle = async (id) => {
    try {
      await announcementApi.toggleAnnouncement(id);
      toast.success("Announcement toggled");
      loadAnnouncements();
    } catch (error) {
      toast.error("Failed to toggle announcement");
    }
  };

  const handleEdit = (announcement) => {
    setFormData(announcement);
    setIsEditing(true);
    setShowModal(true);
  };

  const handleNew = () => {
    setFormData({
      title: "",
      content: "",
      category: "general",
      targetAudience: "all",
    });
    setIsEditing(false);
    setShowModal(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <Spinner />
      </div>
    );
  }

  const inputSelectClass =
    "w-full py-2 px-3 border border-[var(--color-border)] rounded-md text-sm font-body bg-white text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[rgba(27,67,50,0.15)]";
  const labelClass = "block font-body text-xs font-medium text-[var(--color-text-muted)] mb-1.5";

  return (
    <div className="space-y-6 min-w-0">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <h1 className="font-display text-[22px] font-bold text-[var(--color-text)]">Announcements</h1>
        <Button onClick={handleNew} className="flex items-center justify-center gap-2 w-full sm:w-auto min-h-[2.75rem]">
          <Plus size={18} className="shrink-0" />
          New Announcement
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {announcements.map((announcement) => (
          <Card key={announcement.id}>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-start">
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-base font-semibold text-[var(--color-text)] break-words">
                  {announcement.title}
                </h3>
                <p className="font-body text-sm text-[var(--color-text-muted)] mt-2 break-words">{announcement.content}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <Badge variant="blue">{announcement.category}</Badge>
                  <Badge variant="default">{announcement.targetAudience}</Badge>
                  <Badge variant={announcement.isActive ? "success" : "warning"}>
                    {announcement.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleEdit(announcement)}
                  className="flex items-center justify-center min-h-[2.5rem] min-w-[2.5rem] sm:min-w-0 sm:px-4"
                  aria-label="Edit"
                >
                  <Edit2 size={16} strokeWidth={2} />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleToggle(announcement.id)}
                  className="flex items-center justify-center min-h-[2.5rem] min-w-[2.5rem] sm:min-w-0 sm:px-4"
                  aria-label="Toggle"
                >
                  <Eye size={16} strokeWidth={2} />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={showModal}
        title={isEditing ? "Edit Announcement" : "New Announcement"}
        onClose={() => setShowModal(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Title"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            required
          />

          <div>
            <label className={labelClass}>Content</label>
            <textarea
              value={formData.content}
              onChange={(e) =>
                setFormData({ ...formData, content: e.target.value })
              }
              rows="4"
              className={inputSelectClass}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Category</label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className={inputSelectClass}
              >
                <option value="general">General</option>
                <option value="event">Event</option>
                <option value="holiday">Holiday</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Target Audience</label>
              <select
                value={formData.targetAudience}
                onChange={(e) =>
                  setFormData({ ...formData, targetAudience: e.target.value })
                }
                className={inputSelectClass}
              >
                <option value="all">All</option>
                <option value="parents">Parents</option>
                <option value="staff">Staff</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 justify-end">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setShowModal(false)}
              className="min-h-[2.75rem]"
            >
              Cancel
            </Button>
            <Button type="submit" className="min-h-[2.75rem]">{isEditing ? "Update Announcement" : "Create Announcement"}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
