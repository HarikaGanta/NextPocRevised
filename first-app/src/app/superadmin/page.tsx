import RoleProtected from "@/components/RoleProtected";

export default function SuperadminPage() {
  return (
    <RoleProtected allowedRoles={["superadmin"]}>
      <div>
        <h1 className="text-2xl font-bold">Superadmin Dashboard</h1>
        <p>Only superadmins can see this.</p>
      </div>
    </RoleProtected>
  );
}
