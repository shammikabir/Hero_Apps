import axios from "axios";
import { useEffect, useState } from "react";

const useCustomHook = () => {
  const [apps, setapps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios("/Alldata.json")
      .then((res) => {
        console.log("✅ Fetched data:", res.data); // এখানে data দেখা যাবে
        setapps(res.data);
      })
      .catch((err) => {
        console.error("❌ Error fetching data:", err);
        setError(err);
      })
      .finally(() => setLoading(false));
  }, []);

  return { apps, loading, error };
};

export default useCustomHook;
