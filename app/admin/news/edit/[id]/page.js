"use client";

import { Box, Heading, Button, Spinner, Flex, Text } from "@chakra-ui/react";
import Link from "next/link";
import { useEffect, useState, use } from "react";
import NewsForm from "@/components/admin/NewsForm";
import { newsService } from "@/utils/api";
import AdminToast, { useAdminToast } from "@/components/admin/AdminToast";

export default function EditNewsPage({ params }) {
  const { id } = use(params);
  const [initialData, setInitialData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast, toastData } = useAdminToast();

  useEffect(() => {
    const fetchNewsItem = async () => {
      try {
        const res = await newsService.getAllNews();
        const item = res.data?.find((n) => n.id === parseInt(id));
        if (item) {
          setInitialData(item);
        } else {
          throw new Error("Not found");
        }
      } catch (error) {
        toast({
          title: "Ошибка загрузки",
          description: "Не удалось получить данные публикации",
          status: "error",
          duration: 3500,
        });
      } finally {
        setIsLoading(false);
      }
    };

    if (id) fetchNewsItem();
  }, [id, toast]);

  if (isLoading) {
    return (
      <Flex justify="center" align="center" minH="260px">
        <Spinner size="lg" color="#981509" />
      </Flex>
    );
  }

  if (!initialData) {
    return (
      <Box
        p={8}
        bg="#FFFFFF"
        borderRadius="14px"
        border="1px solid #E7E0D2"
        textAlign="center"
      >
        <Text color="#6B6154" mb={4}>
          Новость не найдена.
        </Text>
        <Button
          as={Link}
          href="/admin/news"
          size="sm"
          bg="#332B1F"
          color="#FFFFFF"
          borderRadius="10px"
          _hover={{ bg: "#4A3F2F", textDecoration: "none" }}
        >
          Вернуться к списку
        </Button>
        <AdminToast toastData={toastData} />
      </Box>
    );
  }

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
          Редактирование новости: {initialData.title}
        </Heading>
      </Flex>
      <NewsForm initialData={initialData} />
      <AdminToast toastData={toastData} />
    </Box>
  );
}
