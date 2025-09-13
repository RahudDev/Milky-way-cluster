import React, { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

const Booking: React.FC = () => {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "15min" });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <Cal
        namespace="15min"
        calLink="rahuddev/15min"
        style={{
          width: "100%",
          height: "100%",
          overflow: "hidden",
          border: "none",
        }}
        config={{ layout: "month_view" }}
      />
    </div>
  );
};

export default Booking;
