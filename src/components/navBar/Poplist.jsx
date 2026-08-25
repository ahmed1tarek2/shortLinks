import { Box, Button, Text, VStack } from "@chakra-ui/react";
import React from "react";
import { Link } from "react-router-dom";

function Poplist() {
  return (
    <Box
      display={{ base: "block", md: "none" }}
      position="absolute"
      top="calc(100% + 12px)"
      left="20px"
      right="20px"
      bg="#3B3054"
      borderRadius="16px"
      p="24px"
      zIndex="20"
      boxShadow="0 20px 40px rgba(0,0,0,0.25)"
    >
      <VStack gap="24px">
        <Link to="/features">
          <Text color="white" fontWeight="bold" fontSize="18px">
            Features
          </Text>
        </Link>
        <Link to="/pricing">
          <Text color="white" fontWeight="bold" fontSize="18px">
            Pricing
          </Text>
        </Link>
        <Link to="/resources">
          <Text color="white" fontWeight="bold" fontSize="18px">
            Resources
          </Text>
        </Link>

        <Box w="100%" h="1px" bg="whiteAlpha.300" />

        <Link to="/login">
          <Text color="white" fontWeight="bold" fontSize="18px">
            Login
          </Text>
        </Link>

        <Button
          width="100%"
          bg="teal.400"
          color="white"
          rounded="full"
          size="lg"
          fontWeight="bold"
          _hover={{ bg: "teal.500" }}
        >
          Sign Up
        </Button>
      </VStack>
    </Box>
  );
}

export default Poplist;
