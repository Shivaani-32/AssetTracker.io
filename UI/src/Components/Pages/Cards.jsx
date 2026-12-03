import React, { useState, useEffect } from 'react';
import { Spinner, Box, Alert, AlertIcon, Text, Flex, Button, useToast, Input } from '@chakra-ui/react';
import axios from 'axios';

function CompanyCard({ symbol }) {
  const [companyDataState, setCompanyDataState] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1); // New state for quantity
  const toast = useToast();

  const fetchData = async () => {
    const token = 'cqqfe5hr01qnqep1gfh0cqqfe5hr01qnqep1gfhg';
    const url = `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${token}`;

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
        setCompanyDataState(null);
        
      } else {
        const { c: currentPrice, dp: percentageChange, d: change } = res.data;

        const processedData = {
          currentPrice,
          percentageChange,
          change,
        };

        setCompanyDataState(processedData);
      }
    } catch (error) {
      setCompanyDataState(null);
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

  useEffect(() => {
    fetchData();
  }, [symbol]);

  const submitHandler = async (event) => {
    event.preventDefault();

    const input = {
      company: symbol,
      price: companyDataState.currentPrice, // Calculated price
      quantity, // Quantity from input field
    };

    console.log(input);

    try {
      const response = await axios.post('http://localhost:8080/api/stocks/buy', input);
      console.log(response.data);

      toast({
        title: 'Success',
        description: `Successfully bought ${quantity} shares of ${symbol}.`,
        status: 'success',
        duration: 2000,
        isClosable: true,
      });

      // Refetch the data
      fetchData();
    } catch (error) {
      console.error('Failed to submit the buy request', error);
      toast({
        title: 'Error',
        description: 'Failed to submit the buy request.',
        status: 'error',
        duration: 2000,
        isClosable: true,
      });
    }
  };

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

  if (!companyDataState) {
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

  const { currentPrice, percentageChange, change } = companyDataState;

  return (
    <Box p={5} borderWidth="1px" borderRadius="lg" overflow="hidden">
      <Text fontSize="2xl" fontWeight="bold">
        {symbol}
      </Text>
      <Flex justifyContent="space-between" mt={4}>
        <Text fontSize="lg">Current Price: ${currentPrice.toFixed(2)}</Text>
        <Text fontSize="lg">Change: ${change.toFixed(2)}</Text>
        <Text fontSize="lg">Percentage Change: {percentageChange.toFixed(2)}%</Text>
        <Text>{percentageChange > 0 && (
                                            <span style={{ color: 'green' }}>&#9650;</span>)}
                                            {percentageChange < 0 && (
                                            <span style={{ color: 'red' }}>&#9660;</span>)}</Text>
      </Flex>
      <Flex mt={4} alignItems="center">
        <Text mr={4} fontSize="lg">Quantity:</Text>
        <Input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          width="100px"
          min={1}
        />
      </Flex>
      <Button
        mt={4}
        colorScheme="teal"
        onClick={submitHandler}
      >
        Buy
      </Button>
    </Box>
  );
}

export default CompanyCard;
