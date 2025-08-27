"use client"

import { useEffect, useState } from "react";
import Papa from "papaparse";
import React from "react";
import { Button } from "./components/ui/button";
import { Download } from "lucide-react";

const CsvExport = ({ data, fileName }) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // We are now on the client-side
  }, []);

  const handleExport = () => {
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");

    if (navigator.msSaveBlob) {
      navigator.msSaveBlob(blob, fileName);
    } else {
      link.href = URL.createObjectURL(blob);
      link.style = "visibility:hidden";
      link.download = fileName;

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
    }
  };

  if (!isClient) {
    // Render nothing or a loading state on the server
    return null;
  }

  return (
    <div>
      <Button onClick={handleExport} variant="outline" size="sm">
        <Download className="h-4 w-4 mr-2" />
        <p>Export</p>
      </Button>
    </div>
  );
};

export default CsvExport;
