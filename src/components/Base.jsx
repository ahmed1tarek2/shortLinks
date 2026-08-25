import { Box, Button, Stack, Image, Text, VStack } from "@chakra-ui/react";
import React from "react";

function Base() {
  return (
    <Box
      maxW="1100px"
      mx="auto"
      px={{ base: "20px", md: "40px" }}
      py={{ base: "40px", md: "70px" }}
    >
      <Stack
        direction={{ base: "column", md: "row" }}
        align="center"
        justify="space-between"
        gap={{ base: "32px", md: "20px" }}
      >
        <Box
          position="relative"
          flexShrink="0"
          w="100%"
          maxW={{ base: "100%", md: "480px" }}
          px={{ base: "10%", md: "0" }}
          order={{ base: 1, md: 2 }}
        >
          <Box
            position="absolute"
            top="50%"
            left="50%"
            transform="translate(-50%, -50%)"
            w="130%"
            h="120%"
            bg="gray.50"
            borderRadius="full"
            zIndex="0"
          />
          <Image
            src="assets/images/illustration-working.svg"
            position="relative"
            zIndex="1"
            w="100%"
          />
        </Box>

        <VStack
          align={{ base: "center", md: "start" }}
          textAlign={{ base: "center", md: "left" }}
          gap="20px"
          maxW="480px"
          order={{ base: 2, md: 1 }}
        >
          <Text
            fontSize={{ base: "36px", md: "56px" }}
            fontWeight="extrabold"
            lineHeight="1.2"
            color="gray.800"
          >
            More than just shorter links
          </Text>

          <Text
            fontSize={{ base: "16px", md: "17px" }}
            color="gray.500"
            lineHeight="1.6"
          >
            Build your brand's recognition and get detailed insights on how your
            links are performing.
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
        </VStack>
      </Stack>
    </Box>
  );
}

export default Base;
