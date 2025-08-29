import React from "react";

const Exporter = ({ data }) => {
  const downloadCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," + data.join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "scraped_data.csv";
    link.click();
  };

  return (
    <button className="btn secondary" onClick={downloadCSV}>
       Export CSV
    </button>
  );
};

export default Exporter;
