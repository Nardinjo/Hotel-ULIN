import { useState } from "react";
import PageHeader from "../components/common/PageHeader";
import HotelsToolbar from "../components/hotels/toolbar/HotelsToolbar";
import HotelsTable from "../components/hotels/table/HotelsTable";
import AddHotelDialog from "../components/hotels/dialogs/AddHotelDialog";

export default function Hotels() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [open, setOpen] = useState(false);

  return (
    <>
      <PageHeader
        title="Hotels"
        subtitle="Manage all hotels connected to the platform."
        buttonText="Add Hotel"
        onButtonClick={() => setOpen(true)}
      />

      <HotelsToolbar
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
      />

      <HotelsTable />

      <AddHotelDialog
        open={open}
        onClose={() => setOpen(false)}
        onCreated={() => window.location.reload()}
      />
    </>
  );
}