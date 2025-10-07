import axios from "axios";
import { useEffect, useState } from "react";

const useCustomHook = () => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios("/Alldata.json")
      .then((res) => {
        console.log("✅ Fetched data:", res.data); // এখানে data দেখা যাবে
        setProduct(res.data);
      })
      .catch((err) => {
        console.error("❌ Error fetching data:", err);
        setError(err);
      })
      .finally(() => setLoading(false));
  }, []);

  return { product, loading, error };
};

export default useCustomHook;
