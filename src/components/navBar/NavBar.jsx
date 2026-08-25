import { Box, Button, HStack, Image, Text } from "@chakra-ui/react";
import React from "react";
import { Link } from "react-router-dom";
import { FiMenu } from "react-icons/fi";
import Poplist from "./Poplist";

function NavBar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isClose, setIsClose] = React.useState(true);
  return (
    <Box borderColor="gray.100" py="20px" position={"relative"}>
      <HStack
        maxW="1100px"
        mx="auto"
        px={{ base: "20px", md: "40px" }}
        justify="space-between"
      >
        <HStack gap="40px">
          <Image src="assets/images/logo.svg" />

          <HStack gap="24px" display={{ base: "none", md: "flex" }}>
            <Link to="/features">
              <Text
                color="gray.500"
                fontWeight="medium"
                _hover={{ color: "gray.800" }}
              >
                Features
              </Text>
            </Link>
            <Link to="/pricing">
              <Text
                color="gray.500"
                fontWeight="medium"
                _hover={{ color: "gray.800" }}
              >
                Pricing
              </Text>
            </Link>
            <Link to="/resources">
              <Text
                color="gray.500"
                fontWeight="medium"
                _hover={{ color: "gray.800" }}
              >
                Resources
              </Text>
            </Link>
          </HStack>
        </HStack>

        <HStack gap="24px" display={{ base: "none", md: "flex" }}>
          <Link to="/login">
            <Text
              color="gray.500"
              fontWeight="medium"
              _hover={{ color: "gray.800" }}
            >
              Login
            </Text>
          </Link>
          <Button
            as={Link}
            to="/signup"
            bg="teal.400"
            color="white"
            rounded="full"
            px="24px"
            _hover={{ bg: "teal.500" }}
          >
            Sign Up
          </Button>
        </HStack>
        <Box display={{ base: "block", md: "none" }} cursor="pointer">
          <Button
            bg="white"
            p="8px"
            minW="auto"
            h="auto"
            _hover={{ borderColor: "gray.300" }}
            onClick={() => {
              setIsOpen(!isOpen);
            }}
          >
            <FiMenu size="24px" color="#3B3054" />
          </Button>
          {isOpen && <Poplist />}
        </Box>
      </HStack>
    </Box>
  );
}

export default NavBar;
