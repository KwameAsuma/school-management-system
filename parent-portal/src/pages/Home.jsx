import React, { useEffect, useState } from "react";
import { parentApi } from "../api/parent.api";
import { announcementApi } from "../api/announcement.api";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Spinner } from "../components/ui/Spinner";
import { Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../hooks/useAuth";

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [children, setChildren] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const kids = await parentApi.getMyChildren();
        setChildren(kids.children || []);
        const ann = await announcementApi.getAnnouncements();
        setAnnouncements(ann.announcements || []);
      } catch (err) {
        toast.error("Failed to load home data");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <Spinner />
      </div>
    );

  const firstName = user?.firstName || "Parent";
  const preview = announcements.slice(0, 3);

  return (
    <div className="space-y-6 min-w-0">
      <h1 className="font-display text-22 font-bold text-[var(--color-text)]">
        Good morning, {firstName}
      </h1>

      {/* Child summary: single card — Design Brief */}
      <Card>
        <h2 className="font-display text-16 font-semibold text-[var(--color-text)] mb-3">
          My Child
        </h2>
        {children.length === 0 ? (
          <p className="font-body text-14 text-[var(--color-text-muted)]">
            No linked children
          </p>
        ) : (
          <>
            {children.slice(0, 1).map((c) => (
              <div key={c.id} className="flex items-center gap-3 sm:gap-4">
                <div className="p-3 bg-[var(--color-accent-light)] rounded-md shrink-0">
                  <Users size={20} className="text-[var(--color-accent)]" strokeWidth={2} />
                </div>
                <div className="min-w-0">
                  <p className="font-body font-medium text-14 text-[var(--color-text)]">
                    {c.firstName} {c.lastName}
                  </p>
                  <p className="font-body text-14 text-[var(--color-text-muted)]">
                    Grade {c.grade} • Section {c.section}
                  </p>
                  <p className="font-mono text-13 text-[var(--color-text-faint)]">
                    {c.studentCode}
                  </p>
                </div>
                <Button
                  onClick={() => navigate("/my-child")}
                  variant="secondary"
                  className="ml-auto shrink-0 min-h-[2.75rem]"
                >
                  View Child Details
                </Button>
              </div>
            ))}
          </>
        )}
      </Card>

      {/* Announcements preview: 3 items, title + date only, "View all" link — Design Brief */}
      <div>
        <h2 className="font-display text-16 font-semibold text-[var(--color-text)] mb-3">
          Announcements
        </h2>
        {preview.length === 0 ? (
          <p className="font-body text-14 text-[var(--color-text-muted)]">
            No announcements
          </p>
        ) : (
          <ul className="space-y-2">
            {preview.map((a) => (
              <li key={a.id} className="font-body">
                <span className="text-14 font-medium text-[var(--color-text)]">{a.title}</span>
                <span className="text-11 text-[var(--color-text-faint)] ml-2">
                  {new Date(a.publishedAt).toLocaleDateString()}
                </span>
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
