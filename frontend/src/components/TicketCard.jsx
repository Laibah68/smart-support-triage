import API from "../services/api"; 

function TicketCard({ ticket, onDelete }) {
  const handleDoubleClick = async () => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      try {
        await API.delete(`tickets/${ticket.id}/`);
        onDelete(ticket.id); 
      } catch (err) {
        console.error("Delete failed:", err);
        alert("Failed to delete ticket!");
      }
    }
  };

  return (
    <div
      onDoubleClick={handleDoubleClick}
      className={`bg-white rounded-2xl shadow-xl p-6 transition hover:scale-105
        ${ticket.priority === "High" ? "border-2 border-red-500" : "border"}`}
    >
      <h2 className="text-xl font-bold mb-2">{ticket.title}</h2>
      <p className="text-gray-600 mb-3">{ticket.summary}</p>

      <div className="flex justify-between">
        <span className="text-sm bg-gray-200 px-3 py-1 rounded-full">
          {ticket.category}
        </span>

        {ticket.priority === "High" && (
          <span className="text-red-600 font-bold">Critical</span>
        )}
      </div>
    </div>
  );
}

export default TicketCard;