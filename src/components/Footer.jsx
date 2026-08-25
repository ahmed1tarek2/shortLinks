import { Box, Grid, HStack, Image, Text, VStack } from "@chakra-ui/react";
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <Box
      bg="#232134"
      py={{ base: "40px", md: "70px" }}
      px={{ base: "20px", md: "40px" }}
      w="100%"
      overflow="hidden"
    >
      <Box
        maxW="1100px"
        w="100%"
        mx="auto"
        display="flex"
        flexDir={{ base: "column", md: "row" }}
        justify={{ base: "center", md: "flex-start" }}
        align="center"
        gap={{ base: "40px", md: "60px" }}
        textAlign={{ base: "center", md: "left" }}
      >
        <Image
          src="/assets/images/logo.svg"
          filter="brightness(0) invert(1)"
          h="24px"
          w="auto"
          maxW="140px"
          objectFit="contain"
          flexShrink="0"
          alt="Shortly logo"
          mx="auto"
        />
        <Grid
          templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }}
          gap={{ base: "32px", md: "60px" }}
        >
          <VStack align={{ base: "center", md: "start" }} gap="12px">
            <Text color="gray.400" fontWeight="bold" mb="4px">
              Features
            </Text>
            <Link to="/">
              <Text color="white" _hover={{ color: "teal.300" }}>
                Link Shortening
              </Text>
            </Link>
            <Link to="/">
              <Text color="white" _hover={{ color: "teal.300" }}>
                Branded Links
              </Text>
            </Link>
            <Link to="/">
              <Text color="white" _hover={{ color: "teal.300" }}>
                Analytics
              </Text>
            </Link>
          </VStack>

          <VStack align={{ base: "center", md: "start" }} gap="12px">
            <Text color="gray.400" fontWeight="bold" mb="4px">
              Resources
            </Text>
            <Link to="/">
              <Text color="white" _hover={{ color: "teal.300" }}>
                Blog
              </Text>
            </Link>
            <Link to="/">
              <Text color="white" _hover={{ color: "teal.300" }}>
                Developers
              </Text>
            </Link>
            <Link to="/">
              <Text color="white" _hover={{ color: "teal.300" }}>
                Support
              </Text>
            </Link>
          </VStack>

          <VStack align={{ base: "center", md: "start" }} gap="12px">
            <Text color="gray.400" fontWeight="bold" mb="4px">
              Company
            </Text>
            <Link to="/">
              <Text color="white" _hover={{ color: "teal.300" }}>
                About
              </Text>
            </Link>
            <Link to="/">
              <Text color="white" _hover={{ color: "teal.300" }}>
                Our Team
              </Text>
            </Link>
            <Link to="/">
              <Text color="white" _hover={{ color: "teal.300" }}>
                Careers
              </Text>
            </Link>
            <Link to="/">
              <Text color="white" _hover={{ color: "teal.300" }}>
                Contact
              </Text>
            </Link>
          </VStack>
        </Grid>

        <HStack
          gap="16px"
          w={{ base: "100%", md: "auto" }}
          justify={{ base: "center", md: "flex-start" }}
          ml={{ base: "0", md: "auto" }}
        >
          {["facebook", "twitter", "pinterest", "instagram"].map((icon) => (
            <Box
              key={icon}
              as="a"
              href="#"
              w="20px"
              h="20px"
              cursor="pointer"
              opacity="0.9"
              _hover={{
                opacity: "1",
                filter:
                  "brightness(0) invert(60%) sepia(60%) saturate(500%) hue-rotate(130deg)",
              }}
            >
              <Image
                src={`assets/images/icon-${icon}.svg`}
                filter="brightness(0) invert(1)"
              />
            </Box>
          ))}
        </HStack>
      </Box>
    </Box>
  );
}

export default Footer;
