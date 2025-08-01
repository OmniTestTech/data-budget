// components/ChartDRE.tsx
import React, { useEffect, useState } from 'react';
import { Area, Bar, ComposedChart, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import axios from 'axios';

interface DataPoint {
  mes: string;
  realizado: number;
  previsto: number;
}

export default function ChartDRE() {
  const [data, setData] = useState<DataPoint[]>([]);

  useEffect(() => {
    async function fetchData() {
      const response = await axios.get<DataPoint[]>('/api/dashboard');
      setData(response.data);
    }
    fetchData();
  }, []);

  return (
    <ResponsiveContainer width="100%" height={300}>
      <ComposedChart data={data}>
        <XAxis dataKey="mes" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="realizado" barSize={20} />
        <Area type="monotone" dataKey="previsto" fillOpacity={0.2} />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
