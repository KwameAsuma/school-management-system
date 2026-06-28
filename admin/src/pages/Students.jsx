import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { studentApi } from "../api/student.api";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Table } from "../components/ui/Table";
import { Spinner } from "../components/ui/Spinner";
import { Plus, Download, Search } from "lucide-react";
import toast from "react-hot-toast";

export function Students() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [grade, setGrade] = useState("");
  const [status, setStatus] = useState("active");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const loadStudents = useCallback(async () => {
    try {
      setLoading(true);
      const res = await studentApi.getStudents({
        search: search || undefined,
        grade: grade || undefined,
        status,
        page,
        limit: 20,
      });
      setStudents(res.students || []);
      setTotalPages(res.totalPages || 0);
    } catch (error) {
      toast.error("Failed to load students");
    } finally {
      setLoading(false);
    }
  }, [search, grade, status, page]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadStudents();
    }, 300);
    return () => clearTimeout(timer);
  }, [search, grade, status, page]);

  const handleExport = async () => {
    try {
      const blob = await studentApi.exportStudents({
        search: search || undefined,
        grade: grade || undefined,
        status,
      });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "students.xlsx";
      a.click();
      toast.success("Students exported");
    } catch (error) {
      toast.error("Export failed");
    }
  };

  const columns = [
    {
      key: "studentCode",
      label: "Code",
      render: (val) => <span className="font-mono text-13 font-medium text-[var(--color-text)]">{val}</span>,
    },
    {
      key: "firstName",
      label: "Name",
      render: (_, row) => `${row.firstName} ${row.lastName}`,
    },
    { key: "grade", label: "Grade" },
    { key: "section", label: "Section" },
    {
      key: "status",
      label: "Status",
      render: (val) => <span className="font-body text-14 text-[var(--color-text-muted)] capitalize">{val}</span>,
    },
  ];

  return (
    <div className="space-y-6 min-w-0">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <h1 className="font-display text-[22px] font-bold text-[var(--color-text)]">Students</h1>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={handleExport} className="min-h-[2.75rem] flex items-center gap-2">
            <Download size={18} className="shrink-0" />
            Export
          </Button>
          <Button onClick={() => navigate("/students/new")} className="min-h-[2.75rem] flex items-center gap-2">
            <Plus size={18} className="shrink-0" />
            Add Student
          </Button>
        </div>
      </div>

      {/* Filter bar: directly above table, no card — Design Brief */}
      <div className="bg-[var(--color-bg)] pb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-faint)]" strokeWidth={2} />
            <Input
              placeholder="Search by name or code..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-10"
            />
          </div>

          <select
            value={grade}
            onChange={(e) => {
              setGrade(e.target.value);
              setPage(1);
            }}
            className="w-full py-2 px-3 border border-[var(--color-border)] rounded-md text-sm font-body bg-white text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[rgba(27,67,50,0.15)]"
          >
            <option value="">All Grades</option>
            {["1", "2", "3", "4", "5", "6"].map((g) => (
              <option key={g} value={g}>
                Grade {g}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="w-full py-2 px-3 border border-[var(--color-border)] rounded-md text-sm font-body bg-white text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[rgba(27,67,50,0.15)]"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="graduated">Graduated</option>
          </select>
        </div>
      </div>

      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-md overflow-hidden min-w-0 shadow-card">
        <Table
          columns={columns}
          data={students}
          loading={loading}
          onRowClick={(row) => navigate(`/students/${row.id}`)}
          getRowClassName={(row) => (row.status === "active" ? "border-l-4 border-l-[var(--color-success)]" : "")}
        />
      </div>

      {totalPages > 1 && (
        <div className="flex flex-wrap justify-center items-center gap-2">
          <Button
            variant="secondary"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="min-h-[2.75rem]"
          >
            Previous
          </Button>
          <span className="font-body text-sm text-[var(--color-text-muted)] order-first w-full text-center sm:order-none sm:w-auto">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="secondary"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="min-h-[2.75rem]"
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
