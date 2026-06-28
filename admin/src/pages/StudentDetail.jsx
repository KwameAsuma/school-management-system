import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { studentApi } from "../api/student.api";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Card } from "../components/ui/Card";
import { Modal } from "../components/ui/Modal";
import { Spinner } from "../components/ui/Spinner";
import { Badge } from "../components/ui/Badge";
import { ArrowLeft, Edit2, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

export function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const loadStudent = async () => {
      try {
        const res = await studentApi.getStudent(id);
        setStudent(res);
        setFormData(res);
      } catch (error) {
        toast.error("Failed to load student");
        navigate("/students");
      } finally {
        setLoading(false);
      }
    };

    loadStudent();
  }, [id, navigate]);

  const handleSave = async () => {
    try {
      await studentApi.updateStudent(id, formData);
      setStudent(formData);
      setEditing(false);
      toast.success("Student updated successfully");
    } catch (error) {
      toast.error("Failed to update student");
    }
  };

  const handleDelete = async () => {
    try {
      await studentApi.deleteStudent(id);
      toast.success("Student deleted");
      navigate("/students");
    } catch (error) {
      toast.error("Failed to delete student");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <Spinner />
      </div>
    );
  }

  if (!student) {
    return (
      <div className="text-center py-12">
        <p className="font-body text-14 text-[var(--color-text-muted)]">Student not found.</p>
      </div>
    );
  }

  const parents = student.Parents || student.parents || [];
  const selectClass =
    "w-full py-2 px-3 border border-[var(--color-border)] rounded-md text-14 font-body bg-white text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[rgba(27,67,50,0.15)]";
  const labelClass = "block font-body text-12 font-medium text-[var(--color-text-muted)] mb-1.5";
  const metaClass = "font-body text-12 text-[var(--color-text-muted)]";
  const valueClass = "font-body text-14 text-[var(--color-text)]";

  return (
    <div className="w-full space-y-6 min-w-0">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          <Button
            variant="secondary"
            onClick={() => navigate("/students")}
            className="p-2 min-h-[2.5rem] min-w-[2.5rem] shrink-0"
            aria-label="Back"
          >
            <ArrowLeft size={18} strokeWidth={2} />
          </Button>
          <h1 className="font-display text-22 font-bold text-[var(--color-text)] truncate">
            {student.firstName} {student.lastName}
          </h1>
        </div>
        {!editing && (
          <div className="flex flex-wrap gap-2">
            <Button
              variant="secondary"
              onClick={() => setEditing(true)}
              className="flex items-center justify-center gap-2 min-h-[2.75rem] flex-1 sm:flex-initial"
            >
              <Edit2 size={18} className="shrink-0" strokeWidth={2} />
              Edit
            </Button>
            <Button
              variant="danger"
              onClick={() => setShowDeleteModal(true)}
              className="flex items-center justify-center gap-2 min-h-[2.75rem] flex-1 sm:flex-initial"
            >
              <Trash2 size={18} className="shrink-0" strokeWidth={2} />
              Deactivate
            </Button>
          </div>
        )}
      </div>

      {/* Two-column: left student info, right linked parent — Design Brief */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className={metaClass}>Student Code</p>
                <p className="font-mono text-13 font-medium text-[var(--color-text)]">{student.studentCode}</p>
              </div>
              <div>
                <p className={metaClass}>Status</p>
                <Badge variant={student.status === "active" ? "success" : "warning"}>{student.status}</Badge>
              </div>
            </div>

            {editing ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="First Name"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  />
                  <Input
                    label="Last Name"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  />
                </div>
                <Input
                  label="Date of Birth"
                  type="date"
                  value={formData.dateOfBirth?.substring(0, 10) || ""}
                  onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Gender</label>
                    <select
                      value={formData.gender || ""}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className={selectClass}
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Grade</label>
                    <select
                      value={formData.grade || ""}
                      onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                      className={selectClass}
                    >
                      {["1", "2", "3", "4", "5", "6"].map((g) => (
                        <option key={g} value={g}>Grade {g}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <Input
                  label="Section"
                  value={formData.section || ""}
                  onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                />
                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:gap-2">
                  <Button onClick={handleSave} className="min-h-[2.75rem]">Save Changes</Button>
                  <Button variant="secondary" onClick={() => setEditing(false)} className="min-h-[2.75rem]">Cancel</Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><p className={metaClass}>First Name</p><p className={valueClass}>{student.firstName}</p></div>
                  <div><p className={metaClass}>Last Name</p><p className={valueClass}>{student.lastName}</p></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><p className={metaClass}>Gender</p><p className={valueClass}>{student.gender || "—"}</p></div>
                  <div><p className={metaClass}>Grade</p><p className={valueClass}>{student.grade}</p></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><p className={metaClass}>Section</p><p className={valueClass}>{student.section || "—"}</p></div>
                  <div><p className={metaClass}>Enrollment Date</p><p className={valueClass}>{student.enrollmentDate ? new Date(student.enrollmentDate).toLocaleDateString() : "—"}</p></div>
                </div>
              </div>
            )}
          </div>
        </Card>

        <Card>
          <h2 className="font-display text-16 font-semibold text-[var(--color-text)] mb-4">
            Linked Parent
          </h2>
          {parents.length === 0 ? (
            <p className="font-body text-14 text-[var(--color-text-muted)]">
              Not linked
            </p>
          ) : (
            <ul className="space-y-3">
              {parents.map((p) => (
                <li key={p.id} className="font-body text-14">
                  <span className="text-[var(--color-text-muted)] capitalize">{p.relationship || "Guardian"}</span>
                  {p.phone && (
                    <span className="text-[var(--color-text)] ml-2 font-mono text-13">{p.phone}</span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Modal
        isOpen={showDeleteModal}
        title="Deactivate Student"
        onClose={() => setShowDeleteModal(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>Cancel</Button>
            <Button variant="danger" onClick={handleDelete}>Deactivate Student</Button>
          </>
        }
      >
        <p className="font-body text-14 text-[var(--color-text-muted)]">
          Are you sure you want to deactivate this student? This action cannot be undone.
        </p>
      </Modal>
    </div>
  );
}
