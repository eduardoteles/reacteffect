import type { User } from "../App";

interface OutputComponentProps {
  users: User[];
  info: boolean;
  onDelete: (id: number) => void;
}

const OutputComponent = ({ users, info, onDelete }: OutputComponentProps) => {
  return (
    <div style={{ maxWidth: "600px", margin: "2rem auto", padding: "24px", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <style>{`
        .delete-btn {
          background-color: hsla(340, 85%, 60%, 0.08);
          color: hsla(340, 85%, 60%, 0.9);
          border: 1px solid hsla(340, 85%, 60%, 0.2);
          padding: 6px 14px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .delete-btn:hover {
          background-color: hsla(340, 85%, 60%, 0.95);
          color: #ffffff;
          border-color: transparent;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px hsla(340, 85%, 60%, 0.25);
        }
        .delete-btn:active {
          transform: translateY(0) scale(0.97);
        }
        .user-item {
          transition: all 0.25s ease;
          border-radius: 12px;
          padding: 8px 16px;
        }
        .user-item:hover {
          background-color: hsla(220, 20%, 97%, 0.8);
        }
        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 500;
        }
        .status-loading {
          background-color: hsla(45, 100%, 90%, 0.6);
          color: hsla(45, 100%, 35%, 1);
        }
        .status-done {
          background-color: hsla(150, 100%, 90%, 0.6);
          color: hsla(150, 100%, 30%, 1);
        }
      `}</style>

      <ul style={{ listStyleType: "none", padding: 0, margin: "0 0 20px 0", display: "flex", flexDirection: "column", gap: "10px" }}>
        {users.map((user) => (
          <li className="flex justify-between border-b-4 user-item" key={user.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div className="flex " style={{ display: "flex", gap: "16px" }}>
              <p className="my-3 px-3" style={{ margin: 0, fontWeight: 600, color: "#1a1a1a" }}>{user.username}</p>
              <p className="my-3 px-3" style={{ margin: 0, color: "#666" }}>{user.email}</p>
            </div>
            <button className="delete-btn" onClick={() => onDelete(user.id)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6"/>
              </svg>
              Delete
            </button>
          </li>
        ))}
      </ul>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ fontSize: "0.85rem", color: "#666" }}>System Status:</span>
        <div className={`status-badge ${info ? "status-loading" : "status-done"}`}>
          {info ? (
            <>
              <span className="animate-pulse" style={{ display: "inline-block", width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "currentColor" }}></span>
              Loading
            </>
          ) : (
            <>
              <span style={{ display: "inline-block", width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "currentColor" }}></span>
              Done
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default OutputComponent;
