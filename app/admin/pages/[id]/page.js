"use client";

import {
  Box,
  Button,
  Flex,
  Heading,
  Text,
  VStack,
  IconButton,
  Spinner,
  Badge,
} from "@chakra-ui/react";
import { useEffect, useState, use } from "react";
import Link from "next/link";
import { pagesService } from "@/utils/api";
import SectionFormBuilder from "@/components/admin/SectionFormBuilder";
import AdminToast, { useAdminToast } from "@/components/admin/AdminToast";

export default function EditPageSections({ params }) {
  const { id } = use(params);
  const [page, setPage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast, toastData } = useAdminToast();

  const [editingSection, setEditingSection] = useState(null);
  const [formData, setFormData] = useState({
    type: "hero",
    data: "{}",
    visible: true,
  });

  const fetchPage = async () => {
    try {
      setIsLoading(true);
      const res = await pagesService.getAllPages();
      const p = res.data?.find((x) => x.id === parseInt(id));
      if (p) {
        p.sections?.sort((a, b) => a.order - b.order);
        setPage(p);
      } else {
        throw new Error("Not found");
      }
    } catch (error) {
      toast({
        title: "Ошибка загрузки страницы",
        status: "error",
        duration: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchPage();
  }, [id]);

  const handleSaveSection = async () => {
    try {
      let parsedData = formData.data;
      if (typeof parsedData === "string") {
        try {
          parsedData = JSON.parse(parsedData);
        } catch (e) {
          parsedData = {};
        }
      }
      const payload = {
        type: formData.type,
        visible: Boolean(formData.visible),
        data: parsedData,
      };

      if (editingSection) {
        await pagesService.updateSection(id, editingSection.id, payload);
        toast({
          title: "Секция обновлена",
          status: "success",
          duration: 2500,
        });
      } else {
        await pagesService.createSection(id, payload);
        toast({
          title: "Секция добавлена",
          status: "success",
          duration: 2500,
        });
      }
      setEditingSection(null);
      setFormData({ type: "hero", data: "{}", visible: true });
      fetchPage();
    } catch (error) {
      toast({
        title: "Ошибка сохранения",
        description:
          error.response?.data?.message ||
          error.response?.data?.error ||
          "Проверьте корректность данных секции",
        status: "error",
        duration: 4000,
      });
    }
  };

  const handleDeleteSection = async (sectionId) => {
    if (!window.confirm("Удалить эту секцию?")) return;
    try {
      await pagesService.deleteSection(id, sectionId);
      toast({
        title: "Секция удалена",
        status: "info",
        duration: 2500,
      });
      if (editingSection?.id === sectionId) {
        setEditingSection(null);
      }
      fetchPage();
    } catch (error) {
      toast({
        title: "Ошибка удаления секции",
        status: "error",
        duration: 3000,
      });
    }
  };

  const handleReorder = async (currentIndex, direction) => {
    if (!page.sections) return;
    const newIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= page.sections.length) return;

    const newSections = [...page.sections];
    const temp = newSections[currentIndex];
    newSections[currentIndex] = newSections[newIndex];
    newSections[newIndex] = temp;

    const orderIds = newSections.map((s) => s.id);
    try {
      await pagesService.reorderSections(id, orderIds);
      toast({
        title: "Порядок секций обновлен",
        status: "success",
        duration: 2000,
      });
      fetchPage();
    } catch (error) {
      toast({
        title: "Ошибка сортировки",
        status: "error",
        duration: 3000,
      });
    }
  };

  const openEditor = (section = null) => {
    if (section) {
      setEditingSection(section);
      setFormData({
        type: section.type,
        data: section.data,
        visible: section.visible,
      });
    } else {
      setEditingSection(null);
      setFormData({
        type: "hero",
        data: '{\n  "title": "",\n  "subtitle": ""\n}',
        visible: true,
      });
    }
  };

  if (isLoading) {
    return (
      <Flex justify="center" align="center" minH="260px">
        <Spinner size="lg" color="#981509" />
      </Flex>
    );
  }

  if (!page) {
    return (
      <Box
        p={8}
        bg="#FFFFFF"
        borderRadius="14px"
        border="1px solid #E7E0D2"
        textAlign="center"
      >
        <Text color="#6B6154" mb={4}>
          Страница не найдена
        </Text>
        <Button
          as={Link}
          href="/admin/pages"
          size="sm"
          bg="#332B1F"
          color="#FFFFFF"
          borderRadius="10px"
          _hover={{ bg: "#4A3F2F", textDecoration: "none" }}
        >
          Вернуться к списку страниц
        </Button>
        <AdminToast toastData={toastData} />
      </Box>
    );
  }

  return (
    <Box>
      <Flex gap={6} direction={{ base: "column", lg: "row" }} align="flex-start">
        {/* Left side: List of sections */}
        <Box
          flex={1}
          w="full"
          bg="#FFFFFF"
          p={6}
          borderRadius="14px"
          border="1px solid #E7E0D2"
          boxShadow="0 2px 10px -4px rgba(51, 43, 31, 0.05)"
        >
          <Flex
            mb={6}
            align="center"
            justify="space-between"
            flexWrap="wrap"
            gap={3}
          >
            <Flex align="center" gap={3}>
              <Button
                as={Link}
                href="/admin/pages"
                size="xs"
                bg="#FAF9F6"
                color="#332B1F"
                border="1px solid #E7E0D2"
                borderRadius="8px"
                _hover={{ bg: "#F3EAD6", textDecoration: "none" }}
              >
                <Flex align="center" gap={1}>
                  <Box
                    as="span"
                    className="material-symbols-outlined"
                    fontSize="16px"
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
              >
                Секции: {page.title}
              </Heading>
            </Flex>
            <Button
              bg="#981509"
              color="#FFFFFF"
              size="sm"
              borderRadius="10px"
              _hover={{ bg: "#7C1006" }}
              onClick={() => openEditor()}
            >
              <Flex align="center" gap={1}>
                <Box
                  as="span"
                  className="material-symbols-outlined"
                  fontSize="18px"
                >
                  add
                </Box>
                <Text>Добавить секцию</Text>
              </Flex>
            </Button>
          </Flex>

          <VStack align="stretch" gap={2.5}>
            {page.sections?.map((section, index) => {
              const isSelected = editingSection?.id === section.id;
              return (
                <Flex
                  key={section.id}
                  p={3.5}
                  border="1px solid"
                  borderColor={isSelected ? "#981509" : "#E7E0D2"}
                  borderLeftWidth={isSelected ? "3px" : "1px"}
                  borderRadius="12px"
                  justify="space-between"
                  align="center"
                  bg={isSelected ? "#FBF1F0" : "#FAF9F6"}
                  transition="all 0.15s ease"
                >
                  <Box>
                    <Flex align="center" gap={2}>
                      <Text
                        fontSize="xs"
                        fontWeight="700"
                        color="#938879"
                        style={{ fontVariantNumeric: "tabular-nums" }}
                      >
                        #{index + 1}
                      </Text>
                      <Text fontWeight="700" color="#332B1F" fontSize="sm">
                        {section.type}
                      </Text>
                    </Flex>
                    <Badge
                      mt={1.5}
                      px={2}
                      py={0.5}
                      borderRadius="full"
                      fontSize="11px"
                      fontWeight="600"
                      bg={section.visible ? "#EEF7F2" : "#F3EAD6"}
                      color={section.visible ? "#1F6E43" : "#6B6154"}
                      border="1px solid"
                      borderColor={section.visible ? "#C6E6D4" : "#E7E0D2"}
                    >
                      {section.visible ? "Видна" : "Скрыта"}
                    </Badge>
                  </Box>
                  <Flex gap={1.5}>
                    <IconButton
                      aria-label="Переместить вверх"
                      size="xs"
                      bg="#FFFFFF"
                      color="#332B1F"
                      border="1px solid #E7E0D2"
                      borderRadius="8px"
                      _hover={{ bg: "#F3EAD6" }}
                      disabled={index === 0}
                      onClick={() => handleReorder(index, "up")}
                    >
                      <Box
                        as="span"
                        className="material-symbols-outlined"
                        fontSize="16px"
                      >
                        arrow_upward
                      </Box>
                    </IconButton>
                    <IconButton
                      aria-label="Переместить вниз"
                      size="xs"
                      bg="#FFFFFF"
                      color="#332B1F"
                      border="1px solid #E7E0D2"
                      borderRadius="8px"
                      _hover={{ bg: "#F3EAD6" }}
                      disabled={index === page.sections.length - 1}
                      onClick={() => handleReorder(index, "down")}
                    >
                      <Box
                        as="span"
                        className="material-symbols-outlined"
                        fontSize="16px"
                      >
                        arrow_downward
                      </Box>
                    </IconButton>
                    <IconButton
                      aria-label="Редактировать секцию"
                      size="xs"
                      bg="#FFFFFF"
                      color="#332B1F"
                      border="1px solid #E7E0D2"
                      borderRadius="8px"
                      _hover={{ bg: "#332B1F", color: "#FFFFFF" }}
                      onClick={() => openEditor(section)}
                    >
                      <Box
                        as="span"
                        className="material-symbols-outlined"
                        fontSize="15px"
                      >
                        edit
                      </Box>
                    </IconButton>
                    <IconButton
                      aria-label="Удалить секцию"
                      size="xs"
                      bg="#FFFFFF"
                      color="#981509"
                      border="1px solid #E8B4AF"
                      borderRadius="8px"
                      _hover={{ bg: "#981509", color: "#FFFFFF" }}
                      onClick={() => handleDeleteSection(section.id)}
                    >
                      <Box
                        as="span"
                        className="material-symbols-outlined"
                        fontSize="15px"
                      >
                        delete
                      </Box>
                    </IconButton>
                  </Flex>
                </Flex>
              );
            })}
            {(!page.sections || page.sections.length === 0) && (
              <Text color="#938879" textAlign="center" py={6} fontSize="sm">
                Нет секций на этой странице
              </Text>
            )}
          </VStack>
        </Box>

        {/* Right side: Editor */}
        <Box
          flex={1}
          w="full"
          bg="#FFFFFF"
          p={6}
          borderRadius="14px"
          border="1px solid #E7E0D2"
          boxShadow="0 2px 10px -4px rgba(51, 43, 31, 0.05)"
        >
          <Heading
            size="sm"
            fontFamily="heading"
            fontWeight="700"
            color="#332B1F"
            mb={5}
            pb={3}
            borderBottom="1px solid #E7E0D2"
          >
            {editingSection
              ? `Редактирование секции: ${editingSection.type}`
              : "Новая секция"}
          </Heading>

          <VStack align="stretch" gap={4}>
            <Box>
              <Text
                as="label"
                display="block"
                mb={1.5}
                fontSize="xs"
                fontWeight="600"
                textTransform="uppercase"
                letterSpacing="0.06em"
                color="#6B6154"
              >
                Тип компонента (type)
              </Text>
              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value })
                }
                style={{
                  width: "100%",
                  height: "42px",
                  padding: "0 12px",
                  borderRadius: "10px",
                  border: "1px solid #E7E0D2",
                  background: "#FAF9F6",
                  fontSize: "14px",
                  color: "#332B1F",
                  outline: "none",
                }}
              >
                <option value="hero">Hero</option>
                <option value="features">Features</option>
                <option value="programs">Programs</option>
                <option value="tech_results">Tech & Results</option>
                <option value="ai">EmpasisAI (Нейросеть)</option>
                <option value="teachers">Teachers</option>
                <option value="alumni">Alumni</option>
                <option value="testimonials">Testimonials</option>
                <option value="news">News & Map</option>
                <option value="location">LocationMap (Yandex)</option>
              </select>
            </Box>

            <Box>
              <Text
                as="label"
                display="block"
                mb={2}
                fontSize="xs"
                fontWeight="600"
                textTransform="uppercase"
                letterSpacing="0.06em"
                color="#6B6154"
              >
                Содержимое
              </Text>
              <SectionFormBuilder
                type={formData.type}
                dataStr={formData.data}
                onChange={(newData) =>
                  setFormData({ ...formData, data: newData })
                }
              />
            </Box>

            <Flex
              align="center"
              gap={3}
              p={3}
              bg="#F8F4EA"
              border="1px solid #E7E0D2"
              borderRadius="10px"
            >
              <input
                type="checkbox"
                id="section-visible-toggle"
                checked={formData.visible}
                onChange={(e) =>
                  setFormData({ ...formData, visible: e.target.checked })
                }
                style={{
                  width: "18px",
                  height: "18px",
                  cursor: "pointer",
                  accentColor: "#981509",
                }}
              />
              <Text
                as="label"
                htmlFor="section-visible-toggle"
                fontSize="sm"
                fontWeight="600"
                color="#332B1F"
                cursor="pointer"
              >
                Отображать на сайте
              </Text>
            </Flex>

            <Button
              bg="#981509"
              color="#FFFFFF"
              borderRadius="10px"
              h="44px"
              _hover={{ bg: "#7C1006" }}
              onClick={handleSaveSection}
            >
              {editingSection ? "Сохранить изменения" : "Добавить секцию"}
            </Button>
          </VStack>
        </Box>
      </Flex>

      <AdminToast toastData={toastData} />
    </Box>
  );
}
