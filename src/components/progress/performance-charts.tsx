"use client";

import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function PerformanceCharts({
  masteryData,
  quizTrend,
}: {
  masteryData: {
    chapter: string;
    completion: number;
    quizAverage: number;
    practiceAccuracy: number;
  }[];
  quizTrend: {
    label: string;
    score: number;
  }[];
}) {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Chapter mastery</CardTitle>
        </CardHeader>
        <CardContent className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={masteryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(18,33,47,0.08)" />
              <XAxis dataKey="chapter" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="completion" fill="#1f7a74" radius={[8, 8, 0, 0]} />
              <Bar dataKey="practiceAccuracy" fill="#f4c974" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Quiz trend</CardTitle>
        </CardHeader>
        <CardContent className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={quizTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(18,33,47,0.08)" />
              <XAxis dataKey="label" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
              <Tooltip />
              <Line type="monotone" dataKey="score" stroke="#1f7a74" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
