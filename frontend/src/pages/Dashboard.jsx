import { useEffect, useState } from "react"; 
import API from "../services/api";
import TicketCard from "../components/TicketCard";
import Loader from "../components/Loader";
import { Link } from "react-router-dom";

function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const [filteredTickets, setFilteredTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    API.get("tickets/")
      .then((res) => {
        setTickets(res.data.data);
        setFilteredTickets(res.data.data);
        setLoading(false);
      }) 
      .catch((err) => {
        console.log("ERROR:", err.response);
        setLoading(false);
      });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token"); 
    window.location.href = "/login";  
  };
  
  const handleFilter = (category) => {
    setFilter(category);

    if (category === "All") {
      setFilteredTickets(tickets);
    } else {
      const filtered = tickets.filter(
        (ticket) => ticket.category === category
      );
      setFilteredTickets(filtered);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="bg-gray-100 min-h-screen p-8 relative">
      
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      <div className="font-bold mb-6">
        <Link
          to="/create"
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:scale-105 transition"
        >
          + Create Ticket
        </Link>
      </div>

      <div className="mb-6 flex gap-4">
        <button onClick={() => handleFilter("All")} className="px-4 py-2 bg-gray-300 rounded-lg">
          All
        </button>
        <button onClick={() => handleFilter("Auth")} className="px-4 py-2 bg-blue-500 text-white rounded-lg">
          Auth
        </button>
        <button onClick={() => handleFilter("General")} className="px-4 py-2 bg-green-500 text-white rounded-lg">
          General
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTickets.map((ticket) => (
          <TicketCard
            key={ticket.id}
            ticket={ticket}
            onDelete={(deletedId) => {
              const updatedTickets = tickets.filter(t => t.id !== deletedId);
              setTickets(updatedTickets);

              const updatedFiltered = filteredTickets.filter(t => t.id !== deletedId);
              setFilteredTickets(updatedFiltered);
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;