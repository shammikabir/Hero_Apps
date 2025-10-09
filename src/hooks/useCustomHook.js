import axios from "axios";
import { useEffect, useState } from "react";

const useCustomHook = () => {
  const [apps, setapps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios("../Alldata.json")
      .then((res) => {
        setapps(res.data);
      })
      .catch((err) => {
        console.error(" Error fetching data:", err);
        setError(err);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleNavigation = (navigate, path) => {
    setLoading(true);
    setTimeout(() => {
      navigate(path);
      setLoading(false);
    }, 150);
  };

  return { apps, loading, error, handleNavigation };
};

export default useCustomHook;
