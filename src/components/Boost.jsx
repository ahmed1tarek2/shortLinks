import { Box, Button, Image, Text } from "@chakra-ui/react";
import React from "react";

function Boost() {
  return (
    <Box
      bg="#3B3054"
      position="relative"
      overflow="hidden"
      py={{ base: "50px", md: "70px" }}
      px={{ base: "20px", md: "40px" }}
      textAlign="center"
    >
      {/* image for pc */}
      <Image
        src="assets/images/bg-boost-desktop.svg"
        position="absolute"
        inset="0"
        w="100%"
        h="100%"
        objectFit="cover"
        zIndex="0"
        display={{base:"none",md:"block"}}
      />
      {/* img for mobile */}
      <Image
        src="assets/images/bg-boost-mobile.svg"
        position="absolute"
        inset="0"
        w="100%"
        h="100%"
        objectFit="cover"
        zIndex="0"
        display={{base:"block",md:"none"}}
      />

      <Box position="relative" zIndex="1">
        <Text
          fontSize={{ base: "24px", md: "32px" }}
          fontWeight="extrabold"
          color="white"
          mb="24px"
        >
          Boost your links today
        </Text>

        <Button
          bg="teal.400"
          color="white"
          rounded="full"
          size="lg"
          px="32px"
          fontWeight="bold"
          _hover={{ bg: "teal.500" }}
        >
          Get Started
        </Button>
      </Box>
    </Box>
  );
}

export default Boost;
