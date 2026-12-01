"use client";

import {
  Box,
  Button,
  Flex,
  Heading,
  Text,
  Spinner,
  Badge,
  SimpleGrid,
  Input,
  Textarea,
  HStack,
} from "@chakra-ui/react";
import { useEffect, useState, useRef } from "react";
import { galleryService, mediaService } from "@/utils/api";
import AdminToast, { useAdminToast } from "@/components/admin/AdminToast";

const CATEGORIES = [
  { id: "all", label: "Все категории" },
  { id: "campus", label: "Территория и архитектура" },
  { id: "labs", label: "Лаборатории и IT" },
  { id: "classrooms", label: "Классы и аудитории" },
  { id: "sports", label: "Спорт и здоровье" },
  { id: "events", label: "Жизнь школы и события" },
];

const INITIAL_GALLERY = [];

const inputStyle = {
  bg: "#FAF9F6",
  border: "1px solid #E7E0D2",
  borderRadius: "10px",
  color: "#332B1F",
  _placeholder: { color: "#938879" },
  _focus: { borderColor: "#332B1F", bg: "#FFFFFF", outline: "none" },
};

const labelStyle = {
  as: "label",
  display: "block",
  fontSize: "xs",
  fontWeight: "600",
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  color: "#6B6154",
  mb: 1.5,
};

export default function AdminGalleryPage() {
  const [items, setItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const fileInputRef = useRef(null);
  const { toast, toastData } = useAdminToast();

  const [formData, setFormData] = useState({
    title: "",
    caption: "",
    type: "image",
    url: "",
    thumbnailUrl: "",
    category: "campus",
    featured: false,
    order: 0,
  });

  const getSavedGallery = () => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("ngs_custom_gallery");
        if (stored) {
          const parsed = JSON.parse(stored);
          const hasMocks =
            Array.isArray(parsed) &&
            parsed.some(
              (it) =>
                it.url?.includes("mixkit") ||
                it.url?.includes("/images/programs/")
            );
          if (!hasMocks && Array.isArray(parsed)) return parsed;
          localStorage.removeItem("ngs_custom_gallery");
        }
      } catch (e) {}
    }
    return INITIAL_GALLERY;
  };

  const persistLocalGallery = (list) => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("ngs_custom_gallery", JSON.stringify(list));
      } catch (e) {}
    }
  };

  const fetchGallery = async () => {
    try {
      setIsLoading(true);
      const res = await galleryService.getAllAdmin();
      if (res?.data && Array.isArray(res.data)) {
        setItems(res.data);
        persistLocalGallery(res.data);
        return;
      }
    } catch (error) {
      console.warn(
        "Backend gallery endpoint offline/404, using cached/fallback gallery."
      );
    } finally {
      setIsLoading(false);
    }

    const localList = getSavedGallery();
    setItems(localList);
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const openModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        title: item.title || "",
        caption: item.caption || "",
        type: item.type || "image",
        url: item.url || "",
        thumbnailUrl: item.thumbnailUrl || "",
        category: item.category || "campus",
        featured: Boolean(item.featured),
        order: item.order || 0,
      });
    } else {
      setEditingItem(null);
      setFormData({
        title: "",
        caption: "",
        type: "image",
        url: "",
        thumbnailUrl: "",
        category: "campus",
        featured: false,
        order: items.length + 1,
      });
    }
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setEditingItem(null);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingMedia(true);
      const res = await mediaService.uploadMedia(file);
      if (res?.data?.url) {
        setFormData((prev) => ({
          ...prev,
          url: res.data.url,
          type: file.type.startsWith("video/") ? "video" : "image",
        }));
        toast({
          title: "Медиафайл загружен",
          status: "success",
          duration: 2000,
        });
      }
    } catch (err) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setFormData((prev) => ({
            ...prev,
            url: event.target.result,
            type: file.type.startsWith("video/") ? "video" : "image",
          }));
          toast({
            title: "Файл добавлен",
            status: "success",
            duration: 2000,
          });
        }
      };
      reader.readAsDataURL(file);
    } finally {
      setUploadingMedia(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.url.trim()) {
      toast({
        title: "Укажите медиафайл",
        description: "URL или загрузка файла обязательны",
        status: "warning",
        duration: 3000,
      });
      return;
    }

    try {
      setIsSubmitting(true);
      let updatedList = [...items];

      if (editingItem) {
        try {
          await galleryService.updateItem(editingItem.id, formData);
        } catch (err) {
          console.warn(
            "Backend gallery update skipped/failed, updating client state."
          );
        }
        updatedList = updatedList.map((i) =>
          i.id === editingItem.id ? { ...i, ...formData } : i
        );
        toast({
          title: "Элемент обновлен",
          status: "success",
          duration: 2000,
        });
      } else {
        const newId = Date.now();
        const newItem = { id: newId, ...formData };
        try {
          const res = await galleryService.createItem(formData);
          if (res?.data?.id) newItem.id = res.data.id;
        } catch (err) {
          console.warn(
            "Backend gallery create skipped/failed, updating client state."
          );
        }
        updatedList.push(newItem);
        toast({
          title: "Элемент добавлен в галерею",
          status: "success",
          duration: 2000,
        });
      }

      setItems(updatedList);
      persistLocalGallery(updatedList);
      closeModal();
    } catch (error) {
      toast({
        title: "Ошибка сохранения",
        description:
          error.response?.data?.message || "Произошла ошибка при сохранении",
        status: "error",
        duration: 4000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (
      !window.confirm(
        `Вы уверены, что хотите удалить "${title || "элемент"}" из галереи?`
      )
    )
      return;

    try {
      try {
        await galleryService.deleteItem(id);
      } catch (err) {}
      const updatedList = items.filter((i) => i.id !== id);
      setItems(updatedList);
      persistLocalGallery(updatedList);
      toast({
        title: "Элемент удален",
        status: "info",
        duration: 2000,
      });
    } catch (error) {
      toast({
        title: "Ошибка удаления",
        status: "error",
        duration: 3000,
      });
    }
  };

  const resolveMedia = (url) => {
    if (!url) return "/images/programs/high.jpg";
    if (
      url.startsWith("/images/") ||
      url.startsWith("data:") ||
      url.startsWith("http")
    )
      return url;
    if (url.startsWith("/")) {
      const base = process.env.NEXT_PUBLIC_API_URL
        ? process.env.NEXT_PUBLIC_API_URL.replace(/\/api\/?$/, "")
        : "https://api.new-generation-school.uz";
      return `${base}${url}`;
    }
    return url;
  };

  const filteredItems =
    selectedCategory === "all"
      ? items
      : items.filter((i) => i.category === selectedCategory);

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
            Галерея жизни и среды школы
          </Heading>
          <Text color="#6B6154" fontSize="sm" mt={1}>
            Управление фото- и видеоматериалами современной среды школы
          </Text>
        </Box>
        <Button
          bg="#981509"
          color="#FFFFFF"
          borderRadius="10px"
          px={4}
          _hover={{ bg: "#7C1006" }}
          onClick={() => openModal()}
        >
          <Flex align="center" gap={1.5}>
            <Box
              as="span"
              className="material-symbols-outlined"
              fontSize="19px"
            >
              add_photo_alternate
            </Box>
            <Text>Добавить в галерею</Text>
          </Flex>
        </Button>
      </Flex>

      {/* Category Filter Tabs */}
      <Flex
        bg="#FFFFFF"
        p={3.5}
        borderRadius="14px"
        border="1px solid #E7E0D2"
        mb={6}
        gap={1.5}
        overflowX="auto"
      >
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <Button
              key={cat.id}
              size="sm"
              borderRadius="10px"
              bg={active ? "#332B1F" : "transparent"}
              color={active ? "#FFFFFF" : "#6B6154"}
              fontWeight={active ? "600" : "500"}
              _hover={{
                bg: active ? "#4A3F2F" : "#FAF9F6",
                color: active ? "#FFFFFF" : "#332B1F",
              }}
              onClick={() => setSelectedCategory(cat.id)}
              flexShrink={0}
            >
              {cat.label}
            </Button>
          );
        })}
      </Flex>

      {isLoading ? (
        <Flex justify="center" align="center" minH="300px">
          <Spinner size="lg" color="#981509" />
        </Flex>
      ) : filteredItems.length === 0 ? (
        <Box
          textAlign="center"
          py={14}
          px={4}
          bg="#FFFFFF"
          borderRadius="14px"
          border="1px dashed #D5CAB6"
        >
          <Box
            as="span"
            className="material-symbols-outlined"
            fontSize="44px"
            color="#D5CAB6"
            mb={2}
            display="block"
          >
            photo_library
          </Box>
          <Text color="#6B6154" mb={4} fontSize="sm">
            В этой категории пока нет материалов
          </Text>
          <Button
            size="sm"
            bg="#981509"
            color="#FFFFFF"
            borderRadius="10px"
            _hover={{ bg: "#7C1006" }}
            onClick={() => openModal()}
          >
            Добавить первый объект
          </Button>
        </Box>
      ) : (
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={5}>
          {filteredItems.map((item) => (
            <Box
              key={item.id}
              bg="#FFFFFF"
              borderRadius="14px"
              border="1px solid #E7E0D2"
              overflow="hidden"
              boxShadow="0 2px 10px -4px rgba(51, 43, 31, 0.05)"
              _hover={{ borderColor: "#D5CAB6", transform: "translateY(-2px)" }}
              transition="all 0.2s ease"
              display="flex"
              flexDirection="column"
            >
              {/* Media Preview Box */}
              <Box position="relative" h="200px" bg="#332B1F" overflow="hidden">
                {item.type === "video" ? (
                  <video
                    src={resolveMedia(item.url)}
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <img
                    src={resolveMedia(item.url)}
                    alt={item.title || "Галерея"}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                    onError={(e) => {
                      e.currentTarget.src = "/images/programs/high.jpg";
                    }}
                  />
                )}

                <Flex position="absolute" top={3} left={3} gap={1.5}>
                  <Badge
                    bg="rgba(51, 43, 31, 0.82)"
                    color="#FAF9F6"
                    px={2}
                    py={0.5}
                    borderRadius="6px"
                    fontSize="11px"
                    fontWeight="600"
                    display="inline-flex"
                    alignItems="center"
                    gap={1}
                  >
                    <Box
                      as="span"
                      className="material-symbols-outlined"
                      fontSize="14px"
                    >
                      {item.type === "video" ? "videocam" : "photo_camera"}
                    </Box>
                    {item.type === "video" ? "Видео" : "Фото"}
                  </Badge>
                  {item.featured && (
                    <Badge
                      bg="#981509"
                      color="#FFFFFF"
                      px={2}
                      py={0.5}
                      borderRadius="6px"
                      fontSize="11px"
                      fontWeight="600"
                      display="inline-flex"
                      alignItems="center"
                      gap={1}
                    >
                      <Box
                        as="span"
                        className="material-symbols-outlined"
                        fontSize="13px"
                      >
                        star
                      </Box>
                      Главная
                    </Badge>
                  )}
                </Flex>

                <Box
                  position="absolute"
                  top={3}
                  right={3}
                  bg="rgba(255, 255, 255, 0.94)"
                  border="1px solid #E7E0D2"
                  px={2}
                  py={0.5}
                  borderRadius="6px"
                  fontSize="xs"
                  fontWeight="700"
                  color="#332B1F"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  #{item.order || 0}
                </Box>
              </Box>

              <Box p={5} flex={1} display="flex" flexDirection="column">
                <Badge
                  alignSelf="flex-start"
                  mb={2}
                  bg="#F3EAD6"
                  color="#332B1F"
                  fontSize="11px"
                  fontWeight="600"
                  px={2.5}
                  py={0.5}
                  borderRadius="6px"
                >
                  {CATEGORIES.find((c) => c.id === item.category)?.label ||
                    item.category}
                </Badge>

                <Heading
                  size="sm"
                  fontFamily="heading"
                  fontWeight="700"
                  color="#332B1F"
                  mb={1}
                  lineHeight="1.3"
                >
                  {item.title || "Без названия"}
                </Heading>

                <Text
                  fontSize="xs"
                  color="#6B6154"
                  lineClamp={2}
                  lineHeight="1.55"
                  mb={4}
                  flex={1}
                >
                  {item.caption || "Описание отсутствует"}
                </Text>

                <Flex
                  justify="space-between"
                  align="center"
                  pt={3}
                  borderTop="1px solid #F3EAD6"
                >
                  <Button
                    size="xs"
                    bg="#FFFFFF"
                    color="#332B1F"
                    border="1px solid #E7E0D2"
                    borderRadius="8px"
                    _hover={{ bg: "#F3EAD6" }}
                    onClick={() => openModal(item)}
                  >
                    Редактировать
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
                </Flex>
              </Box>
            </Box>
          ))}
        </SimpleGrid>
      )}

      {/* Modal Edit/Create */}
      {isOpen && (
        <Box
          position="fixed"
          inset={0}
          bg="rgba(51, 43, 31, 0.48)"
          backdropFilter="blur(4px)"
          zIndex={100}
          display="flex"
          alignItems="center"
          justifyContent="center"
          p={4}
          onClick={closeModal}
        >
          <Box
            bg="#FFFFFF"
            borderRadius="16px"
            border="1px solid #E7E0D2"
            maxW="600px"
            w="full"
            boxShadow="0 24px 60px -15px rgba(51, 43, 31, 0.28)"
            maxH="90vh"
            overflowY="auto"
            onClick={(e) => e.stopPropagation()}
          >
            <Box h="4px" w="full" bg="#981509" />
            <Box p={6}>
              <Flex justify="space-between" align="center" mb={6}>
                <Heading
                  size="md"
                  fontFamily="heading"
                  fontWeight="700"
                  color="#332B1F"
                >
                  {editingItem
                    ? "Редактировать объект галереи"
                    : "Добавить объект в галерею"}
                </Heading>
                <Button
                  size="xs"
                  bg="#FAF9F6"
                  color="#6B6154"
                  border="1px solid #E7E0D2"
                  borderRadius="8px"
                  _hover={{ bg: "#F3EAD6", color: "#332B1F" }}
                  onClick={closeModal}
                  px={2}
                >
                  <Box
                    as="span"
                    className="material-symbols-outlined"
                    fontSize="16px"
                  >
                    close
                  </Box>
                </Button>
              </Flex>

              <form onSubmit={handleSubmit}>
                <Box mb={4}>
                  <Text {...labelStyle}>Заголовок / Название</Text>
                  <Input
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    placeholder="STEM лаборатория и робототехника"
                    {...inputStyle}
                  />
                </Box>

                <Flex gap={4} mb={4}>
                  <Box flex={1}>
                    <Text {...labelStyle}>Тип контента</Text>
                    <select
                      style={{
                        width: "100%",
                        height: "40px",
                        padding: "0 12px",
                        borderRadius: "10px",
                        border: "1px solid #E7E0D2",
                        background: "#FAF9F6",
                        fontSize: "14px",
                        color: "#332B1F",
                        outline: "none",
                      }}
                      value={formData.type}
                      onChange={(e) =>
                        setFormData({ ...formData, type: e.target.value })
                      }
                    >
                      <option value="image">Фотография</option>
                      <option value="video">Видео (автовоспроизведение)</option>
                    </select>
                  </Box>

                  <Box flex={1}>
                    <Text {...labelStyle}>Категория</Text>
                    <select
                      style={{
                        width: "100%",
                        height: "40px",
                        padding: "0 12px",
                        borderRadius: "10px",
                        border: "1px solid #E7E0D2",
                        background: "#FAF9F6",
                        fontSize: "14px",
                        color: "#332B1F",
                        outline: "none",
                      }}
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                    >
                      {CATEGORIES.filter((c) => c.id !== "all").map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </Box>
                </Flex>

                <Box mb={4}>
                  <Text {...labelStyle}>
                    Ссылка на медиафайл или загрузка{" "}
                    <Box as="span" color="#981509">*</Box>
                  </Text>
                  <Flex gap={2} mb={2}>
                    <Input
                      required
                      value={formData.url}
                      onChange={(e) =>
                        setFormData({ ...formData, url: e.target.value })
                      }
                      placeholder="/images/... или https://..."
                      size="sm"
                      h="38px"
                      {...inputStyle}
                    />
                    <Button
                      size="sm"
                      bg="#FFFFFF"
                      color="#332B1F"
                      border="1px solid #E7E0D2"
                      borderRadius="10px"
                      _hover={{ bg: "#F3EAD6" }}
                      onClick={() => fileInputRef.current?.click()}
                      loading={uploadingMedia}
                    >
                      Загрузить
                    </Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*,video/*"
                      style={{ display: "none" }}
                      onChange={handleFileUpload}
                    />
                  </Flex>

                  <Text fontSize="xs" color="#938879" mb={1.5}>
                    Быстрый выбор пресетов:
                  </Text>
                  <HStack gap={1.5} wrap="wrap">
                    {[
                      {
                        label: "Робототехника",
                        url: "/images/programs/high.jpg",
                        type: "image",
                      },
                      {
                        label: "Естественные науки",
                        url: "/images/programs/middle.jpg",
                        type: "image",
                      },
                      {
                        label: "Начальная школа",
                        url: "/images/programs/primary.jpg",
                        type: "image",
                      },
                      {
                        label: "Дошколята",
                        url: "/images/programs/preschool.jpg",
                        type: "image",
                      },
                      {
                        label: "Видео школы",
                        url: "https://assets.mixkit.co/videos/preview/mixkit-group-of-students-studying-in-a-classroom-42654-large.mp4",
                        type: "video",
                      },
                    ].map((preset) => (
                      <Button
                        key={preset.url}
                        size="xs"
                        bg="#F8F4EA"
                        color="#332B1F"
                        border="1px solid #E7E0D2"
                        borderRadius="8px"
                        _hover={{ bg: "#F3EAD6" }}
                        onClick={() =>
                          setFormData({
                            ...formData,
                            url: preset.url,
                            type: preset.type,
                          })
                        }
                      >
                        {preset.label}
                      </Button>
                    ))}
                  </HStack>
                </Box>

                <Flex gap={4} mb={4} align="center">
                  <Box w="120px">
                    <Text {...labelStyle}>Порядок</Text>
                    <Input
                      type="number"
                      value={formData.order}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          order: Number(e.target.value),
                        })
                      }
                      style={{ fontVariantNumeric: "tabular-nums" }}
                      {...inputStyle}
                    />
                  </Box>

                  <Flex
                    align="center"
                    mt={5}
                    gap={2.5}
                    px={3.5}
                    py={2}
                    bg="#F8F4EA"
                    border="1px solid #E7E0D2"
                    borderRadius="10px"
                  >
                    <input
                      type="checkbox"
                      id="featured-check"
                      checked={formData.featured}
                      onChange={(e) =>
                        setFormData({ ...formData, featured: e.target.checked })
                      }
                      style={{
                        width: "17px",
                        height: "17px",
                        cursor: "pointer",
                        accentColor: "#981509",
                      }}
                    />
                    <Text
                      as="label"
                      htmlFor="featured-check"
                      fontSize="sm"
                      fontWeight="600"
                      color="#332B1F"
                      cursor="pointer"
                    >
                      Выводить в топ (Featured)
                    </Text>
                  </Flex>
                </Flex>

                <Box mb={6}>
                  <Text {...labelStyle}>Подпись / Описание</Text>
                  <Textarea
                    rows={3}
                    value={formData.caption}
                    onChange={(e) =>
                      setFormData({ ...formData, caption: e.target.value })
                    }
                    placeholder="Краткое описание оборудования или зоны школы..."
                    {...inputStyle}
                  />
                </Box>

                <Flex
                  justify="flex-end"
                  gap={3}
                  pt={4}
                  borderTop="1px solid #E7E0D2"
                >
                  <Button
                    bg="#FFFFFF"
                    color="#6B6154"
                    border="1px solid #E7E0D2"
                    borderRadius="10px"
                    _hover={{ bg: "#FAF9F6", color: "#332B1F" }}
                    onClick={closeModal}
                  >
                    Отмена
                  </Button>
                  <Button
                    type="submit"
                    bg="#981509"
                    color="#FFFFFF"
                    borderRadius="10px"
                    _hover={{ bg: "#7C1006" }}
                    loading={isSubmitting}
                  >
                    {editingItem ? "Сохранить изменения" : "Добавить"}
                  </Button>
                </Flex>
              </form>
            </Box>
          </Box>
        </Box>
      )}

      <AdminToast toastData={toastData} />
    </Box>
  );
}
