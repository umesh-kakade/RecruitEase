import Login from "./Login";

function HRLogin () {
    return (
        <Login 
            expectedRole="HR"
            loginTitle="HR"
            dashboardPath="/hr/dashboard"
            showRegister={false}
        />
    );
}

export default HRLogin;