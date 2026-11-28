import { useState } from "react";

import PageHeader from "../components/common/PageHeader";
import HotelsToolbar from "../components/hotels/toolbar/HotelsToolbar";
import HotelsTable from "../components/hotels/table/HotelsTable";

export default function Hotels() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  return (
    <>
      <PageHeader
        title="Hotels"
        subtitle="Manage all hotels connected to the platform."
        buttonText="Add Hotel"
        onButtonClick={() => {}}
      />

      <HotelsToolbar
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
      />

      <HotelsTable />
    </>
  );
}