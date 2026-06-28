import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { studentApi } from "../api/student.api";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Card } from "../components/ui/Card";
import toast from "react-hot-toast";

const studentSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  dateOfBirth: z.string().optional(),
  gender: z.string().optional(),
  grade: z.string().min(1, "Grade is required"),
  section: z.string().optional(),
});

export function AddStudent() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(studentSchema),
  });

  const onSubmit = async (data) => {
    try {
      await studentApi.createStudent(data);
      toast.success("Student created successfully");
      navigate("/students");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create student");
    }
  };

  const selectClass =
    "w-full py-2 px-3 border border-[var(--color-border)] rounded-md text-sm font-body bg-white text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-[rgba(27,67,50,0.15)]";
  const labelClass = "block font-body text-xs font-medium text-[var(--color-text-muted)] mb-1.5";

  return (
    <div className="w-full max-w-[40rem] mx-auto min-w-0 px-0">
      <h1 className="font-display text-[22px] font-bold text-[var(--color-text)] mb-6">Add New Student</h1>

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="First Name"
              placeholder="John"
              {...register("firstName")}
              error={errors.firstName?.message}
            />
            <Input
              label="Last Name"
              placeholder="Doe"
              {...register("lastName")}
              error={errors.lastName?.message}
            />
          </div>

          <Input
            label="Date of Birth"
            type="date"
            {...register("dateOfBirth")}
            error={errors.dateOfBirth?.message}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Gender</label>
              <select {...register("gender")} className={selectClass}>
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Grade</label>
              <select {...register("grade")} className={selectClass}>
                <option value="">Select Grade</option>
                {["1", "2", "3", "4", "5", "6"].map((g) => (
                  <option key={g} value={g}>
                    Grade {g}
                  </option>
                ))}
              </select>
              {errors.grade?.message && (
                <p className="font-body text-xs text-[var(--color-danger)] mt-1">{errors.grade.message}</p>
              )}
            </div>
          </div>

          <Input
            label="Section"
            placeholder="A"
            {...register("section")}
            error={errors.section?.message}
          />

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:gap-2">
            <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto min-h-[2.75rem]">
              {isSubmitting ? "Creating..." : "Create Student"}
            </Button>
            <Button variant="secondary" onClick={() => navigate("/students")} className="w-full sm:w-auto min-h-[2.75rem]">
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
