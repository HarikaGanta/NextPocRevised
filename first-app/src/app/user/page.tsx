import RoleProtected from "@/components/RoleProtected";

export default function UserPage() {
  return (
    <RoleProtected allowedRoles={["superadmin", "admin", "user"]}>
      <div>
        <h1 className="text-2xl font-bold">User Dashboard</h1>
        <p>All logged-in users can see this.</p>
      </div>
    </RoleProtected>
  );
}
