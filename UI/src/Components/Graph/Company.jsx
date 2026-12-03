import React, { useState } from 'react';
import { Button, Modal, ModalOverlay, ModalContent, ModalHeader, ModalFooter, ModalBody, useDisclosure } from '@chakra-ui/react';
import EarningsSurpriseChart from './EarningChart';
import SearchBar from '../Helper/SearchBar';

function App() {
  const [selectedSymbol, setSelectedSymbol] = useState('');
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleSelect = (symbol) => {
    setSelectedSymbol(symbol);
    onOpen(); // Open the modal when a symbol is selected
  };

  return (
    <div>
      <SearchBar onSelect={handleSelect} />
      {/* Modal for displaying the chart */}
      <Modal isOpen={isOpen} onClose={onClose} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{selectedSymbol} Earnings Chart</ModalHeader>
          <ModalBody>
            {selectedSymbol && <EarningsSurpriseChart symbol={selectedSymbol} />}
          </ModalBody>
          <ModalFooter>
            <Button colorScheme="blue" mr={3} onClick={onClose}>
              Close
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
}

export default App;
