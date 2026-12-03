import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import axios from 'axios';
import { Spinner, Box, Alert, AlertIcon, useToast } from '@chakra-ui/react';

Chart.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const EarningsSurpriseChart = ({ symbol }) => {
  const [chartDataState, setChartDataState] = useState(null);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  useEffect(() => {
    const fetchData = async () => {
      const token = 'cqqfe5hr01qnqep1gfh0cqqfe5hr01qnqep1gfhg';
      const url = `https://finnhub.io/api/v1/stock/earnings?symbol=${symbol}&token=${token}`;

      setLoading(true);

      try {
        const res = await axios.get(url);

        if (res.data.error) {
          toast({
            title: 'Error',
            description: `Error: ${res.data.error}`,
            status: 'error',
            duration: 2000,
            isClosable: true,
          });
          setChartDataState(null);
        } else if (res.data.length === 0) {
          toast({
            title: 'No Data',
            description: `No earnings data available for ${symbol}`,
            status: 'info',
            duration: 1000,
            isClosable: true,
          });
          setChartDataState(null);
        } else {
          // Processing the data to fit into the chart
          const labels = res.data.map(item => item.period);
          const actualEarnings = res.data.map(item => item.actual);
          const estimatedEarnings = res.data.map(item => item.estimate);
          const surprises = res.data.map(item => item.surprise);

          const processedData = {
            labels,
            datasets: [
              {
                label: 'Actual Earnings',
                data: actualEarnings,
                backgroundColor: 'rgba(75,192,192,0.4)',
                borderColor: 'rgba(75,192,192,1)',
                borderWidth: 1,
              },
              {
                label: 'Estimated Earnings',
                data: estimatedEarnings,
                backgroundColor: 'rgba(153,102,255,0.4)',
                borderColor: 'rgba(153,102,255,1)',
                borderWidth: 1,
              },
              {
                label: 'Surprise',
                data: surprises,
                backgroundColor: 'rgba(255,159,64,0.4)',
                borderColor: 'rgba(255,159,64,1)',
                borderWidth: 1,
              },
            ],
          };

          setChartDataState(processedData);
        }
      } catch (error) {
        setChartDataState(null);
        toast({
          title: 'Error',
          description: `Failed to fetch data for ${symbol}.`,
          status: 'error',
          duration: 1000,
          isClosable: true,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [symbol, toast]);

  if (loading) {
    return (
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        height="400px"
        textAlign="center"
      >
        <Spinner size="xl" />
      </Box>
    );
  }

  if (!chartDataState) {
    return (
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        height="400px"
        textAlign="center"
      >
        <Alert status="info" variant="subtle">
          <AlertIcon />
          No data available.
        </Alert>
      </Box>
    );
  }

  return (
    <Box>
      <h2>{symbol} Earnings Over Time</h2>
      <Bar
        data={chartDataState}
        options={{
          responsive: true,
          plugins: {
            legend: { display: true },
            title: { display: true, text: `${symbol} Earnings by Quarter` },
          },
        }}
      />
    </Box>
  );
};

export default EarningsSurpriseChart;
