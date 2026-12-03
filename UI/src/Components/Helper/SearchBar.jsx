import React, { useState } from 'react';
import axios from 'axios';
import { Button, Input, Box, Spinner, Text, useToast } from '@chakra-ui/react';

const SearchBar = ({ onSelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const handleSearch = async () => {
    if (!query) return;

    setLoading(true);

    try {
      const url = `https://finnhub.io/api/v1/search?q=${query}&token=cqqfe5hr01qnqep1gfh0cqqfe5hr01qnqep1gfhg`;
      const response = await axios.get(url);

      if (response.data.count === 0) {
        toast({
          title: 'No Results Found',
          description: 'No results found for your search query.',
          status: 'info',
          duration: 1500,
          isClosable: true,
        });
        setResults([]);
        
        
      } else {
        setResults(response.data.result);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      toast({
        title: 'Error',
        description: 'Failed to fetch data. Please try again later.',
        status: 'error',
        duration: 1500,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      p={4}
      borderWidth={1}
      borderRadius="md"
      boxShadow="md"
      maxWidth="400px"
      mx="auto"
    >
      <Input
        mb={4}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for a company"
      />
      <Button
        colorScheme="blue"
        onClick={handleSearch}
        isLoading={loading}
        loadingText="Searching..."
        mb={4}
      >
        Search
      </Button>
      {loading ? (
        <Box display="flex" alignItems="center" justifyContent="center">
          <Spinner size="sm" />
          <Text ml={2}>Loading...</Text>
        </Box>
      ) : (
        <Box maxHeight="200px" overflowY="scroll" borderWidth={1} borderRadius="md" borderColor="gray.200">
          {results.length === 0 ? (
            <Text p={4} textAlign="center"></Text>
          ) : (
            results.map((result, index) => (
              <Box
                key={index}
                p={3}
                cursor="pointer"
                borderBottomWidth={1}
                borderColor="gray.200"
                _hover={{ bg: 'gray.100' }}
                onClick={() => onSelect(result.symbol)}
              >
                {result.description} ({result.displaySymbol})
              </Box>
            ))
          )}
        </Box>
      )}
    </Box>
  );
};

export default SearchBar;
