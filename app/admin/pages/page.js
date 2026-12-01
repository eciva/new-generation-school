"use client";

import {
  Box,
  Button,
  Flex,
  Heading,
  Spinner,
  Input,
  Text,
  HStack,
  Badge,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { pagesService } from "@/utils/api";
import AdminToast, { useAdminToast } from "@/components/admin/AdminToast";

const inputStyle = {
  bg: "#FAF9F6",
  border: "1px solid #E7E0D2",
  borderRadius: "10px",
  color: "#332B1F",
  _placeholder: { color: "#938879" },
  _focus: { borderColor: "#332B1F", bg: "#FFFFFF", outline: "none" },
};

export default function AdminPagesList() {
  const [pages, setPages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [newPageSlug, setNewPageSlug] = useState("");
  const [newPageTitle, setNewPageTitle] = useState("");
  const { toast, toastData } = useAdminToast();

  const fetchPages = async () => {
    try {
      setIsLoading(true);
      const res = await pagesService.getAllPages();
      setPages(res.data || []);
    } catch (error) {
      toast({
        title: "Ошибка загрузки страниц",
        status: "error",
        duration: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPages();
  }, []);

  const handleCreatePage = async () => {
    if (!newPageSlug || !newPageTitle) return;
    try {
      setIsCreating(true);
      await pagesService.createPage({
        slug: newPageSlug,
        title: newPageTitle,
      });
      toast({
        title: "Страница создана",
        status: "success",
        duration: 2500,
      });
      setNewPageSlug("");
      setNewPageTitle("");
      fetchPages();
    } catch (error) {
      toast({
        title: error.response?.data?.error || "Ошибка создания страницы",
        status: "error",
        duration: 3500,
      });
    } finally {
      setIsCreating(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Удалить страницу? Это удалит все её секции.")) return;
    try {
      await pagesService.deletePage(id);
      toast({
        title: "Страница удалена",
        status: "info",
        duration: 2500,
      });
      fetchPages();
    } catch (error) {
      toast({
        title: "Ошибка удаления",
        status: "error",
        duration: 3000,
      });
    }
  };

  return (
    <Box>
      <Box mb={6}>
        <Heading
          size="lg"
          fontFamily="heading"
          fontWeight="700"
          color="#332B1F"
          letterSpacing="-0.02em"
        >
          Управление страницами и блоками
        </Heading>
        <Text color="#6B6154" fontSize="sm" mt={1}>
          Создание разделов сайта и настройка модульных секций каждой страницы
        </Text>
      </Box>

      {/* Create Page Card */}
      <Box
        bg="#FFFFFF"
        p={5}
        borderRadius="14px"
        border="1px solid #E7E0D2"
        mb={5}
        boxShadow="0 2px 10px -4px rgba(51, 43, 31, 0.05)"
      >
        <Text
          fontSize="xs"
          fontWeight="600"
          textTransform="uppercase"
          letterSpacing="0.06em"
          color="#6B6154"
          mb={3}
        >
          Новая страница
        </Text>
        <Flex
          gap={3}
          maxW="3xl"
          align={{ base: "stretch", sm: "flex-end" }}
          direction={{ base: "column", sm: "row" }}
        >
          <Box flex={1}>
            <Text
              fontSize="xs"
              fontWeight="600"
              color="#6B6154"
              mb={1.5}
              textTransform="uppercase"
              letterSpacing="0.05em"
            >
              Название (для админки)
            </Text>
            <Input
              value={newPageTitle}
              onChange={(e) => setNewPageTitle(e.target.value)}
              placeholder="Главная страница"
              {...inputStyle}
            />
          </Box>
          <Box flex={1}>
            <Text
              fontSize="xs"
              fontWeight="600"
              color="#6B6154"
              mb={1.5}
              textTransform="uppercase"
              letterSpacing="0.05em"
            >
              Slug (URL)
            </Text>
            <Input
              value={newPageSlug}
              onChange={(e) => setNewPageSlug(e.target.value)}
              placeholder="home"
              {...inputStyle}
            />
          </Box>
          <Button
            bg="#981509"
            color="#FFFFFF"
            borderRadius="10px"
            px={5}
            _hover={{ bg: "#7C1006" }}
            onClick={handleCreatePage}
            loading={isCreating}
            disabled={!newPageSlug || !newPageTitle}
            flexShrink={0}
          >
            <Flex align="center" gap={1.5}>
              <Box
                as="span"
                className="material-symbols-outlined"
                fontSize="18px"
              >
                add
              </Box>
              <Text>Добавить страницу</Text>
            </Flex>
          </Button>
        </Flex>
      </Box>

      {/* Pages Table */}
      <Box
        bg="#FFFFFF"
        borderRadius="14px"
        border="1px solid #E7E0D2"
        boxShadow="0 2px 10px -4px rgba(51, 43, 31, 0.05)"
        overflow="hidden"
      >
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
                    Название
                  </th>
                  <th style={{ padding: "13px 16px", fontWeight: 600 }}>Slug</th>
                  <th style={{ padding: "13px 16px", fontWeight: 600 }}>
                    Кол-во секций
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
                {pages.map((item) => (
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
                        color: "#938879",
                        fontWeight: 600,
                        fontSize: "13px",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      #{item.id}
                    </td>
                    <td
                      style={{
                        padding: "14px 16px",
                        color: "#332B1F",
                        fontWeight: 600,
                        fontSize: "14px",
                      }}
                    >
                      {item.title}
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <Badge
                        bg="#F8F4EA"
                        color="#6B6154"
                        border="1px solid #E7E0D2"
                        px={2.5}
                        py={0.5}
                        borderRadius="6px"
                        fontFamily="monospace"
                        fontSize="xs"
                      >
                        /{item.slug}
                      </Badge>
                    </td>
                    <td
                      style={{
                        padding: "14px 16px",
                        color: "#332B1F",
                        fontWeight: 600,
                        fontSize: "13px",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {item.sections?.length || 0}
                    </td>
                    <td style={{ padding: "14px 16px", textAlign: "right" }}>
                      <HStack gap={1.5} justify="flex-end">
                        <Button
                          as={Link}
                          href={`/admin/pages/${item.id}`}
                          size="xs"
                          bg="#332B1F"
                          color="#FFFFFF"
                          borderRadius="8px"
                          _hover={{ bg: "#4A3F2F", textDecoration: "none" }}
                        >
                          Секции
                        </Button>
                        <Button
                          size="xs"
                          bg="transparent"
                          color="#981509"
                          borderRadius="8px"
                          _hover={{ bg: "#FBF1F0" }}
                          onClick={() => handleDelete(item.id)}
                        >
                          Удалить
                        </Button>
                      </HStack>
                    </td>
                  </tr>
                ))}
                {pages.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      style={{
                        padding: "32px",
                        textAlign: "center",
                        color: "#938879",
                        fontSize: "14px",
                      }}
                    >
                      Нет страниц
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
