"use client";

import {
  Box,
  Button,
  Flex,
  Heading,
  Spinner,
  Badge,
  Text,
  Input,
  HStack,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { newsService } from "@/utils/api";
import AdminToast, { useAdminToast } from "@/components/admin/AdminToast";

export default function AdminNewsList() {
  const [news, setNews] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const { toast, toastData } = useAdminToast();

  const fetchNews = async () => {
    try {
      setIsLoading(true);
      const res = await newsService.getAllNews({ pageSize: 100 });
      setNews(res.data || []);
    } catch (error) {
      toast({
        title: "Не удалось загрузить новости",
        status: "error",
        duration: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const handleDelete = async (id, title) => {
    if (
      !window.confirm(`Вы действительно хотите удалить новость "${title}"?`)
    )
      return;

    try {
      await newsService.deleteNews(id);
      toast({
        title: "Новость удалена",
        status: "info",
        duration: 2500,
      });
      fetchNews();
    } catch (error) {
      toast({
        title: "Ошибка при удалении новости",
        status: "error",
        duration: 3000,
      });
    }
  };

  const filteredNews = news.filter(
    (item) =>
      item.title?.toLowerCase().includes(search.toLowerCase()) ||
      item.category?.toLowerCase().includes(search.toLowerCase())
  );

  const getCategoryStyle = (category) => {
    if (category === "Олимпиада") {
      return { bg: "#FDF6E9", color: "#9A5B13", borderColor: "#EED8AE" };
    }
    if (category === "Мероприятие") {
      return { bg: "#FBF1F0", color: "#981509", borderColor: "#E8B4AF" };
    }
    return { bg: "#F3EAD6", color: "#332B1F", borderColor: "#E7E0D2" };
  };

  return (
    <Box>
      <Flex
        justify="space-between"
        align="center"
        mb={6}
        flexWrap="wrap"
        gap={4}
      >
        <Box>
          <Heading
            size="lg"
            fontFamily="heading"
            fontWeight="700"
            color="#332B1F"
            letterSpacing="-0.02em"
          >
            Новости и публикации
          </Heading>
          <Text color="#6B6154" fontSize="sm" mt={1}>
            Управление новостной лентой, статьями, олимпиадными достижениями
          </Text>
        </Box>
        <Button
          as={Link}
          href="/admin/news/create"
          bg="#981509"
          color="#FFFFFF"
          borderRadius="10px"
          px={4}
          _hover={{ bg: "#7C1006", textDecoration: "none" }}
        >
          <Flex align="center" gap={1.5}>
            <Box
              as="span"
              className="material-symbols-outlined"
              fontSize="19px"
            >
              add
            </Box>
            <Text>Добавить новость</Text>
          </Flex>
        </Button>
      </Flex>

      <Box
        bg="#FFFFFF"
        borderRadius="14px"
        border="1px solid #E7E0D2"
        boxShadow="0 2px 10px -4px rgba(51, 43, 31, 0.05)"
        overflow="hidden"
      >
        <Flex p={4} borderBottom="1px solid #E7E0D2" gap={4} align="center">
          <Box position="relative" maxW="400px" w="full">
            <Box
              as="span"
              className="material-symbols-outlined"
              position="absolute"
              left="12px"
              top="50%"
              transform="translateY(-50%)"
              color="#938879"
              fontSize="18px"
              pointerEvents="none"
              zIndex={2}
            >
              search
            </Box>
            <Input
              pl="38px"
              h="38px"
              size="sm"
              placeholder="Поиск по заголовку или категории..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              bg="#FAF9F6"
              border="1px solid #E7E0D2"
              borderRadius="10px"
              color="#332B1F"
              _placeholder={{ color: "#938879" }}
              _focus={{
                borderColor: "#332B1F",
                bg: "#FFFFFF",
                outline: "none",
              }}
            />
          </Box>
        </Flex>

        {isLoading ? (
          <Flex justify="center" p={12}>
            <Spinner size="lg" color="#981509" />
          </Flex>
        ) : (
          <Box overflowX="auto">
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                textAlign: "left",
              }}
            >
              <thead>
                <tr
                  style={{
                    backgroundColor: "#FAF9F6",
                    borderBottom: "1px solid #E7E0D2",
                    color: "#6B6154",
                    fontSize: "11px",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  <th style={{ padding: "13px 16px", fontWeight: 600 }}>ID</th>
                  <th style={{ padding: "13px 16px", fontWeight: 600 }}>
                    Заголовок
                  </th>
                  <th style={{ padding: "13px 16px", fontWeight: 600 }}>
                    Категория
                  </th>
                  <th style={{ padding: "13px 16px", fontWeight: 600 }}>Дата</th>
                  <th style={{ padding: "13px 16px", fontWeight: 600 }}>
                    Статус
                  </th>
                  <th
                    style={{
                      padding: "13px 16px",
                      fontWeight: 600,
                      textAlign: "right",
                    }}
                  >
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredNews.map((item) => {
                  const catStyle = getCategoryStyle(item.category);
                  return (
                    <tr
                      key={item.id}
                      style={{
                        borderBottom: "1px solid #F3EAD6",
                        transition: "background 0.15s ease",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor = "#FAF9F6")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "transparent")
                      }
                    >
                      <td
                        style={{
                          padding: "14px 16px",
                          fontWeight: 600,
                          color: "#938879",
                          fontSize: "13px",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        #{item.id}
                      </td>
                      <td style={{ padding: "14px 16px", maxWidth: "360px" }}>
                        <Text
                          fontWeight="600"
                          color="#332B1F"
                          fontSize="sm"
                          lineClamp={1}
                        >
                          {item.title}
                        </Text>
                        {item.excerpt && (
                          <Text fontSize="xs" color="#6B6154" lineClamp={1}>
                            {item.excerpt}
                          </Text>
                        )}
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <Badge
                          px={2.5}
                          py={0.5}
                          borderRadius="full"
                          bg={catStyle.bg}
                          color={catStyle.color}
                          border="1px solid"
                          borderColor={catStyle.borderColor}
                          fontSize="11px"
                          fontWeight="600"
                        >
                          {item.category}
                        </Badge>
                      </td>
                      <td
                        style={{
                          padding: "14px 16px",
                          fontSize: "13px",
                          color: "#6B6154",
                          whiteSpace: "nowrap",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {new Date(item.date).toLocaleDateString("ru-RU")}
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <Badge
                          px={2.5}
                          py={0.5}
                          borderRadius="full"
                          bg={item.published ? "#EEF7F2" : "#F8F4EA"}
                          color={item.published ? "#1F6E43" : "#6B6154"}
                          border="1px solid"
                          borderColor={item.published ? "#C6E6D4" : "#E7E0D2"}
                          fontSize="11px"
                          fontWeight="600"
                        >
                          {item.published ? "Опубликовано" : "Черновик"}
                        </Badge>
                      </td>
                      <td style={{ padding: "14px 16px", textAlign: "right" }}>
                        <HStack gap={1.5} justify="flex-end">
                          <Button
                            as={Link}
                            href={`/admin/news/edit/${item.id}`}
                            size="xs"
                            bg="#FFFFFF"
                            color="#332B1F"
                            border="1px solid #E7E0D2"
                            borderRadius="8px"
                            _hover={{ bg: "#F3EAD6", textDecoration: "none" }}
                          >
                            Изменить
                          </Button>
                          <Button
                            size="xs"
                            bg="transparent"
                            color="#981509"
                            borderRadius="8px"
                            _hover={{ bg: "#FBF1F0" }}
                            onClick={() => handleDelete(item.id, item.title)}
                          >
                            Удалить
                          </Button>
                        </HStack>
                      </td>
                    </tr>
                  );
                })}
                {filteredNews.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      style={{
                        padding: "36px 16px",
                        textAlign: "center",
                        color: "#938879",
                        fontSize: "14px",
                      }}
                    >
                      Новостей не найдено
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </Box>
        )}
      </Box>
      <AdminToast toastData={toastData} />
    </Box>
  );
}
