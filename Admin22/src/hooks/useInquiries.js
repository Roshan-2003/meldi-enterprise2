
import { useCallback, useEffect, useState } from "react";
import { request } from "../services/api";

export default function useInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadInquiries = useCallback(async () => {
    try {
      const data = await request("/inquiries");

      setInquiries(
        Array.isArray(data.inquiries) ? data.inquiries : []
      );

      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadInquiries();

    const intervalId = window.setInterval(
      loadInquiries,
      15000
    );

    return () => window.clearInterval(intervalId);
  }, [loadInquiries]);

  const filteredInquiries = inquiries.filter((inquiry) => {
    const searchable = [
      inquiry.referenceId,
      inquiry.customerName,
      inquiry.companyName,
      inquiry.email,
      inquiry.phone,
      inquiry.productName,
      inquiry.categoryName,
      inquiry.message,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchable.includes(query.trim().toLowerCase());
  });

  return {
    inquiries,
    query,
    setQuery,
    error,
    loading,
    loadInquiries,
    filteredInquiries,
  };
}
