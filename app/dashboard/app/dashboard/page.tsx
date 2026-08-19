import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const { getUser, isAuthenticated } = getKindeServerSession();

  // Protect the route: send unauthenticated users back to login
  if (!(await isAuthenticated())) {
    redirect("/api/auth/login");
  }

  const user = await getUser();

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif", maxWidth: "600px", margin: "0 auto" }}>
      <h1>Student Portal</h1>
      <p>Welcome back, <strong>{user?.given_name || "Student"}</strong>!</p>
      
      <div style={{ padding: "1rem", border: "1px solid #ccc", borderRadius: "8px", margin: "1.5rem 0" }}>
        <h3>Account Information</h3>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Status:</strong> Active Candidate</p>
      </div>

      <LogoutLink style={{ color: "white", backgroundColor: "#d9534f", padding: "10px 15px", borderRadius: "5px", textDecoration: "none", display: "inline-block" }}>
        Log out
      </LogoutLink>
    </main>
  );
}
