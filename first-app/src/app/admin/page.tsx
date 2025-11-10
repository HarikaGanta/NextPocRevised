import RoleProtected from "@/components/RoleProtected";

export default function AdminPage() {
  return (
    <RoleProtected allowedRoles={["superadmin", "admin"]}>
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p>Superadmins and admins can see this.</p>
      </div>
    </RoleProtected>
  );
}
