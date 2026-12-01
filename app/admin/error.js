"use client";

import { Box, Heading, Text, Button, VStack, Flex } from "@chakra-ui/react";
import { useEffect } from "react";

export default function AdminError({ error, reset }) {
  useEffect(() => {
    console.error("Admin route error boundary caught:", error);
  }, [error]);

  return (
    <Flex minH="60vh" align="center" justify="center" p={6} bg="#FAF9F6">
      <Box
        maxW="500px"
        w="full"
        bg="#FFFFFF"
        borderRadius="16px"
        border="1px solid #E7E0D2"
        boxShadow="0 14px 36px -18px rgba(51, 43, 31, 0.14)"
        overflow="hidden"
      >
        <Box h="5px" w="full" bg="#981509" />
        <VStack gap={4} p={8} textAlign="center">
          <Flex
            w="52px"
            h="52px"
            borderRadius="14px"
            bg="#FBF1F0"
            border="1px solid #E8B4AF"
            align="center"
            justify="center"
          >
            <Box
              as="span"
              className="material-symbols-outlined"
              fontSize="26px"
              color="#981509"
            >
              error_outline
            </Box>
          </Flex>
          <Heading
            size="md"
            fontFamily="heading"
            fontWeight="700"
            color="#332B1F"
          >
            Не удалось загрузить раздел панели
          </Heading>
          <Text fontSize="sm" color="#6B6154" lineHeight="1.6">
            {error?.message ||
              "Произошла временная ошибка при загрузке данных панели управления."}
          </Text>
          <Button
            mt={2}
            bg="#981509"
            color="#FFFFFF"
            borderRadius="10px"
            px={6}
            _hover={{ bg: "#7C1006" }}
            onClick={() => (reset ? reset() : window.location.reload())}
          >
            <Flex align="center" gap={2}>
              <Box
                as="span"
                className="material-symbols-outlined"
                fontSize="18px"
              >
                refresh
              </Box>
              <Text>Повторить попытку</Text>
            </Flex>
          </Button>
        </VStack>
      </Box>
    </Flex>
  );
}
