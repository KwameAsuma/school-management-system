import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { studentApi } from "../api/student.api";
import { announcementApi } from "../api/announcement.api";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Spinner } from "../components/ui/Spinner";
import { MessageSquare, Plus } from "lucide-react";
import toast from "react-hot-toast";

export function Dashboard() {
  const navigate = useNavigate();
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeAnnouncements: 0,
    allAnnouncements: 0,
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const studentsRes = await studentApi.getStudents({ limit: 1 });
        const announcementsRes = await announcementApi.getAnnouncements();
        const allAnnouncementsList = announcementsRes.announcements || [];
        setAnnouncements(allAnnouncementsList);

        const activeAnnouncementCount = allAnnouncementsList.filter(
          (a) => a.isActive,
        ).length;

        setStats({
          totalStudents: studentsRes.total || 0,
          activeAnnouncements: activeAnnouncementCount,
          allAnnouncements: allAnnouncementsList.length,
        });
      } catch (error) {
        toast.error("Failed to load dashboard data");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <Spinner />
      </div>
    );
  }

  const lastThree = announcements.slice(0, 3);

  return (
    <div className="space-y-6 min-w-0">
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-start">
        <div className="min-w-0">
          <h1 className="font-display text-22 font-bold text-[var(--color-text)]">
            Dashboard
          </h1>
          <p className="font-body text-14 text-[var(--color-text-muted)] mt-1">
            Welcome back. Here&apos;s your school management overview.
          </p>
        </div>
        <p className="font-body text-12 text-[var(--color-text-muted)] shrink-0">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Stat cards: 3-column grid — Design Brief */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-l-4 border-l-[var(--color-accent)] p-6">
          <p className="font-body text-12 uppercase tracking-wide text-[var(--color-text-muted)] mb-1">
            Total Students
          </p>
          <p className="font-display text-28 font-bold text-[var(--color-text)]">
            {stats.totalStudents}
          </p>
        </Card>

        <Card className="border-l-4 border-l-[var(--color-accent)] p-6">
          <p className="font-body text-12 uppercase tracking-wide text-[var(--color-text-muted)] mb-1">
            Active Announcements
          </p>
          <p className="font-display text-28 font-bold text-[var(--color-text)]">
            {stats.activeAnnouncements}
          </p>
          <p className="font-body text-13 text-[var(--color-text-muted)] mt-1">
            of {stats.allAnnouncements} total
          </p>
        </Card>

        <Card className="border-l-4 border-l-[var(--color-accent)] p-6">
          <p className="font-body text-12 uppercase tracking-wide text-[var(--color-text-muted)] mb-1">
            All Announcements
          </p>
          <p className="font-display text-28 font-bold text-[var(--color-text)]">
            {stats.allAnnouncements}
          </p>
        </Card>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Button
          onClick={() => navigate("/students/new")}
          className="flex items-center justify-center gap-2 min-h-[2.75rem] w-full"
        >
          <Plus size={18} className="shrink-0" />
          Add New Student
        </Button>
        <Button
          onClick={() => navigate("/announcements")}
          variant="secondary"
          className="flex items-center justify-center gap-2 min-h-[2.75rem] w-full"
        >
          <Plus size={18} className="shrink-0" />
          Create Announcement
        </Button>
        <Button
          onClick={() => navigate("/ai")}
          variant="secondary"
          className="flex items-center justify-center gap-2 min-h-[2.75rem] w-full"
        >
          <MessageSquare size={18} className="shrink-0" />
          AI Assistant
        </Button>
      </div>

      {/* Last 3 announcements as plain list — title, date, category badge */}
      <div>
        <h2 className="font-display text-16 font-semibold text-[var(--color-text)] mb-3">
          Recent Announcements
        </h2>
        {lastThree.length === 0 ? (
          <p className="font-body text-14 text-[var(--color-text-muted)]">
            No announcements yet.
          </p>
        ) : (
          <ul className="space-y-2">
            {lastThree.map((a) => (
              <li
                key={a.id}
                className="flex flex-wrap items-baseline gap-2 font-body"
              >
                <span className="text-14 text-[var(--color-text)] font-medium">
                  {a.title}
                </span>
                <span className="text-11 text-[var(--color-text-faint)]">
                  {new Date(a.publishedAt).toLocaleDateString()}
                </span>
                <Badge variant="default">{a.category}</Badge>
              </li>
            ))}
          </ul>
        )}
        {announcements.length > 0 && (
          <button
            type="button"
            onClick={() => navigate("/announcements")}
            className="font-body text-12 text-[var(--color-primary)] hover:underline mt-2"
          >
            View all announcements
          </button>
        )}
      </div>
    </div>
  );
}
