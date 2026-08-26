import { Box, Button, HStack, Input, Text, VStack } from "@chakra-ui/react";
import React, { useState } from "react";
import { AxiosInstance } from "../api";
import { useStore } from "../store";

function ShortenLink() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const { links, addLink, toggleCopied, clearLinks } = useStore();

  const handleShorten = async () => {
    if (!url) {
      setError("Please add a link");
      return;
    }

    const validat = /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(url);

    if (!validat) {
      setError("Invalid URL address");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await AxiosInstance.get("", {
        params: { url },
      });

      if (response.data) {
        addLink({
          original: url,
          short: response.data,
          copied: false,
        });
        setUrl("");
      } else {
        setError("Error, try again");
      }
    } catch (error) {
      if (error.response) {
        setError(`Error put another link`);
      } else if (error.request) {
        setError("Lost connection");
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (id, shortUrl) => {
    navigator.clipboard.writeText(shortUrl);
    toggleCopied(id);
  };

  return (
    <Box maxW="1100px" mx="auto" px={{ base: "20px", md: "40px" }} py="20px">
      {/* Shorten box */}
      <Box
        bg="#3B3054"
        borderRadius="16px"
        p={{ base: "24px", md: "40px" }}
        position="relative"
        overflow="hidden"
      >
        <HStack
          gap="16px"
          align="start"
          flexDir={{ base: "column", md: "row" }}
        >
          <Box flex="1" w="100%">
            <Input
              placeholder="Shorten a link here..."
              bg="white"
              borderRadius="8px"
              size="lg"
              border={error ? "2px solid" : "none"}
              borderColor={error ? "red.400" : "transparent"}
              _placeholder={{ color: "gray.400" }}
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            {error && (
              <Text mt="4px" color="red.300" fontStyle="italic" fontSize="sm">
                {error}
              </Text>
            )}
          </Box>

          <Button
            bg="teal.400"
            color="white"
            rounded="8px"
            size="lg"
            px="32px"
            fontWeight="bold"
            flexShrink="0"
            w={{ base: "100%", md: "auto" }}
            _hover={{ bg: "teal.500" }}
            onClick={handleShorten}
            isLoading={loading}
          >
            Shorten It!
          </Button>
          <Button
            bg="red"
            color="white"
            rounded="8px"
            size="lg"
            px="32px"
            fontWeight="bold"
            flexShrink="0"
            w={{ base: "100%", md: "auto" }}
            _hover={{ bg: "teal.500" }}
            onClick={clearLinks}
            isLoading={loading}
          >
            Clear All
          </Button>
        </HStack>
      </Box>

      {/* Results list */}
      <VStack mt="16px" gap="16px" align="stretch">
        {links.map((link) => (
          <HStack
            key={link.id}
            bg="white"
            borderRadius="8px"
            p="16px 24px"
            justify="space-between"
            flexDir={{ base: "column", sm: "row" }}
            align={{ base: "stretch", sm: "center" }}
            gap="12px"
          >
            <Text
              color="gray.800"
              fontWeight="medium"
              overflow="hidden"
              textOverflow="ellipsis"
              whiteSpace="nowrap"
              flex="1"
            >
              {link.original}
            </Text>

            <HStack
              gap="16px"
              justify={{ base: "space-between", sm: "flex-end" }}
            >
              <Text color="teal.400" fontWeight="medium">
                {link.short}
              </Text>
              <Button
                bg={link.copied ? "#3B3054" : "teal.400"}
                color="white"
                rounded="8px"
                px="24px"
                minW="100px"
                _hover={{ bg: link.copied ? "#3B3054" : "teal.500" }}
                onClick={() => handleCopy(link.id, link.short)}
              >
                {link.copied ? "Copied!" : "Copy"}
              </Button>
            </HStack>
          </HStack>
        ))}
      </VStack>
    </Box>
  );
}

export default ShortenLink;
