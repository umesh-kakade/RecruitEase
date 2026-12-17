import Login from "./Login";

function AdminLogin() {
    return (
        <Login
            expectedRole="ADMIN"
            loginTitle="Admin"
            dashboardPath="/admin"
            showRegister={false}
        />
    );
}

export default AdminLogin;