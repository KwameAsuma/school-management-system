import React, { useEffect, useState } from "react";
import { announcementApi } from "../api/announcement.api";
import { Card } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Spinner } from "../components/ui/Spinner";
import toast from "react-hot-toast";

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await announcementApi.getAnnouncements();
        setAnnouncements(res.announcements || []);
      } catch (err) {
        toast.error("Failed to load announcements");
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

  if (announcements.length === 0)
    return (
      <Card>
        <p className="font-body text-14 text-[var(--color-text-muted)] text-center">
          No announcements available.
        </p>
      </Card>
    );

  return (
    <div className="space-y-6 min-w-0">
      <h1 className="font-display text-22 font-bold text-[var(--color-text)]">
        Announcements
      </h1>
      {announcements.map((a) => (
        <Card key={a.id} className="w-full">
          <h3 className="font-display text-16 font-semibold text-[var(--color-text)] break-words">
            {a.title}
          </h3>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            <span className="font-body text-11 text-[var(--color-text-faint)]">
              {new Date(a.publishedAt).toLocaleDateString()}
            </span>
            <Badge variant="outline">{a.category}</Badge>
          </div>
          <p className="font-body text-14 text-[var(--color-text-muted)] mt-3 break-words">
            {openId === a.id
              ? a.content
              : a.content.substring(0, 150) + (a.content.length > 150 ? "..." : "")}
          </p>
          {a.content.length > 150 && (
            <button
              type="button"
              onClick={() => setOpenId(openId === a.id ? null : a.id)}
              className="font-body text-14 text-[var(--color-primary)] hover:underline mt-2 p-0 border-0 bg-transparent cursor-pointer"
            >
              {openId === a.id ? "Show less" : "Read more"}
            </button>
          )}
        </Card>
      ))}
    </div>
  );
}
