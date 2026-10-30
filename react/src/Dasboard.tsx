
import { Link } from "react-router-dom";
import './Dashboard.css';
function Dashboard(){



    return (
        <main className="dashboard-page">
        <section className="dashboard-card">
            <h1>
                Welcome to Digital Wallet Engine !
            </h1>

            <p className="dashboard-description">
                Hi, In this project we can do trnasaction like upi method for small pool of people just create account as user ,
                send the money to anyone safely and securely!
            </p>

<nav className="dashboard-links" aria-label="Wallet actions">
  <Link to='/user'>USER</Link>
  <Link to='/trans'>TRANSACTION</Link>
</nav>

        </section>
        </main>
    )
}
export default Dashboard;