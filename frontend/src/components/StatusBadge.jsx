function StatusBadge({ status }) {
  return (
    <span
      className={`badge ${
        status === "Present" ? "present" : "absent"
      }`}
    >
      {status}
    </span>
  );
}

export default StatusBadge;
