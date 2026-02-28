"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import AssignmentCard from "@/components/AssignmentCard";

interface Assignment {
  _id: string;
  title: string;
  difficulty: string;
  description: string;
}


export default function HomePage() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const res = await api.get("/assignments");
        setAssignments(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAssignments();
  }, []);

  if (loading) return <p>Loading assignments...</p>;

  return (
    <div>
      <h1>CipherSQLStudio</h1>
      {assignments.map((assignment) => (
        <AssignmentCard key={assignment._id} assignment={assignment} />
      ))}
    </div>
  );
}
