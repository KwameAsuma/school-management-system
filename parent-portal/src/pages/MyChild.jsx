import React, { useEffect, useState } from "react";
import { parentApi } from "../api/parent.api";
import { Card } from "../components/ui/Card";
import { Spinner } from "../components/ui/Spinner";
import { Badge } from "../components/ui/Badge";
import toast from "react-hot-toast";

export default function MyChild() {
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await parentApi.getMyChildren();
        setChildren(res.children || []);
      } catch (err) {
        toast.error("Failed to load child data");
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

  if (children.length === 0)
    return (
      <Card>
        <p className="font-body text-14 text-[var(--color-text-muted)] text-center">
          No children linked to your account.
        </p>
      </Card>
    );

  const rowClass = "flex justify-between items-center py-3 border-b border-[var(--color-border)] last:border-0 font-body";
  const labelClass = "text-12 font-medium text-[var(--color-text-muted)]";
  const valueClass = "text-14 text-[var(--color-text)]";

  return (
    <div className="space-y-6 min-w-0">
      <h1 className="font-display text-22 font-bold text-[var(--color-text)]">
        My Child
      </h1>
      {children.map((c) => (
        <Card key={c.id}>
          <h2 className="font-display text-16 font-semibold text-[var(--color-text)] break-words pb-3 border-b border-[var(--color-border)] mb-0">
            {c.firstName} {c.lastName}
          </h2>
          <dl className="mt-0">
            <div className={rowClass}>
              <dt className={labelClass}>Student Code</dt>
              <dd className={`${valueClass} font-mono text-13`}>{c.studentCode}</dd>
            </div>
            <div className={rowClass}>
              <dt className={labelClass}>Grade</dt>
              <dd className={valueClass}>{c.grade}</dd>
            </div>
            <div className={rowClass}>
              <dt className={labelClass}>Section</dt>
              <dd className={valueClass}>{c.section || "—"}</dd>
            </div>
            <div className={rowClass}>
              <dt className={labelClass}>Gender</dt>
              <dd className={valueClass}>{c.gender || "—"}</dd>
            </div>
            <div className={rowClass}>
              <dt className={labelClass}>Enrollment Date</dt>
              <dd className={valueClass}>{c.enrollmentDate ? new Date(c.enrollmentDate).toLocaleDateString() : "—"}</dd>
            </div>
            <div className={rowClass}>
              <dt className={labelClass}>Status</dt>
              <dd>
                <Badge variant={c.status === "active" ? "success" : "warning"}>{c.status}</Badge>
              </dd>
            </div>
          </dl>
        </Card>
      ))}
    </div>
  );
}
