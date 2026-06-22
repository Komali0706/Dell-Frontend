function DeviceTable() {
  const devices = [
    { id: 1, name: "Sensor A", status: "Online" },
    { id: 2, name: "Camera B", status: "Offline" },
    { id: 3, name: "Router C", status: "Online" },
  ];

  return (
    <table className="device-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Device</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {devices.map((device) => (
          <tr key={device.id}>
            <td>{device.id}</td>
            <td>{device.name}</td>
            <td>{device.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DeviceTable;