"use client";

import { Box, Heading, Button, Flex, Text } from "@chakra-ui/react";
import Link from "next/link";
import NewsForm from "@/components/admin/NewsForm";

export default function CreateNewsPage() {
  return (
    <Box>
      <Flex mb={6} align="center" gap={3} flexWrap="wrap">
        <Button
          as={Link}
          href="/admin/news"
          size="sm"
          bg="#FFFFFF"
          color="#332B1F"
          border="1px solid #E7E0D2"
          borderRadius="10px"
          _hover={{ bg: "#F3EAD6", textDecoration: "none" }}
        >
          <Flex align="center" gap={1.5}>
            <Box
              as="span"
              className="material-symbols-outlined"
              fontSize="17px"
            >
              arrow_back
            </Box>
            <Text>Назад</Text>
          </Flex>
        </Button>
        <Heading
          size="md"
          fontFamily="heading"
          fontWeight="700"
          color="#332B1F"
          letterSpacing="-0.02em"
        >
          Создание новости
        </Heading>
      </Flex>
      <NewsForm />
    </Box>
  );
}
