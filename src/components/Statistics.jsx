import { Box, Grid, Text, VStack } from "@chakra-ui/react";
import React from "react";
import { FiTrendingUp, FiUsers, FiFeather } from "react-icons/fi";

const stats = [
  {
    icon: FiTrendingUp,
    title: "Brand Recognition",
    description:
      "Boost your brand recognition with each click. Generic links don't mean a thing. Branded links help instill confidence in your content.",
    offset: "40px",
  },
  {
    icon: FiUsers,
    title: "Detailed Records",
    description:
      "Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.",
    offset: "0px",
  },
  {
    icon: FiFeather,
    title: "Fully Customizable",
    description:
      "Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.",
    offset: "60px",
  },
];

function Statistics() {
  return (
    <Box bg="gray.50" py={{ base: "50px", md: "100px" }}>
      <Box maxW="1100px" mx="auto" px={{ base: "20px", md: "40px" }}>
        <VStack gap="10px" mb={{ base: "50px", md: "100px" }}>
          <Text
            fontSize={{ base: "22px", md: "36px" }}
            fontWeight="extrabold"
            color="gray.800"
            textAlign="center"
          >
            Advanced Statistics
          </Text>
          <Text
            fontSize={{ base: "13px", md: "16px" }}
            color="gray.500"
            textAlign="center"
            maxW="480px"
            lineHeight="1.6"
          >
            Track how your links are performing across the web with our advanced
            statistics dashboard.
          </Text>
        </VStack>

        <Grid
          templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }}
          gap={{ base: "0", md: "24px" }}
        >
          {stats.map((stat, index) => (
            <Box
              key={index}
              position="relative"
              bg="white"
              borderRadius="8px"
              pt="60px"
              px="30px"
              pb="30px"
              mt={{ base: index === 0 ? "0" : "40px", md: stat.offset }}
              textAlign={{ base: "center", md: "left" }}
            >
              {/* connecting line to next card, mobile only */}
              {index !== stats.length - 1 && (
                <Box
                  display={{ base: "block", md: "none" }}
                  position="absolute"
                  bottom="-80px"
                  left="50%"
                  transform="translateX(-50%)"
                  w="2px"
                  h="80px"
                  bg="gray.200"
                  zIndex="0"
                />
              )}

              <Box
                position="absolute"
                top="0"
                left={{ base: "50%", md: "30px" }}
                transform={{
                  base: "translate(-50%, -50%)",
                  md: "translateY(-50%)",
                }}
                w="70px"
                h="70px"
                borderRadius="full"
                bg="#3B3054"
                display="flex"
                alignItems="center"
                justifyContent="center"
                zIndex="1"
              >
                <stat.icon size="28px" color="#2DD4BF" />
              </Box>

              <Box
                w="60px"
                h="4px"
                bg="teal.400"
                mb="16px"
                mx={{ base: "auto", md: "0" }}
              />

              <Text
                fontSize="18px"
                fontWeight="bold"
                color="gray.800"
                mb="10px"
              >
                {stat.title}
              </Text>

              <Text fontSize="14px" color="gray.500" lineHeight="1.7">
                {stat.description}
              </Text>
            </Box>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}

export default Statistics;
