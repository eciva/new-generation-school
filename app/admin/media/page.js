"use client";

import {
  Box,
  Button,
  Flex,
  Heading,
  SimpleGrid,
  Image,
  Text,
  IconButton,
  Spinner,
  Input,
} from "@chakra-ui/react";
import { useEffect, useState, useRef } from "react";
import { mediaService } from "@/utils/api";
import AdminToast, { useAdminToast } from "@/components/admin/AdminToast";

export default function AdminMediaList() {
  const [media, setMedia] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);
  const { toast, toastData } = useAdminToast();

  const fetchMedia = async () => {
    try {
      setIsLoading(true);
      const res = await mediaService.getAllMedia();
      setMedia(res.data || []);
    } catch (error) {
      toast({
        title: "Ошибка загрузки медиатеки",
        status: "error",
        duration: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      await mediaService.uploadMedia(file);
      toast({
        title: "Файл успешно загружен",
        status: "success",
        duration: 2500,
      });
      fetchMedia();
    } catch (error) {
      toast({
        title: "Ошибка загрузки файла",
        status: "error",
        duration: 3000,
      });
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Вы уверены, что хотите удалить этот файл?")) return;

    try {
      await mediaService.deleteMedia(id);
      toast({
        title: "Файл удален",
        status: "info",
        duration: 2500,
      });
      fetchMedia();
    } catch (error) {
      toast({
        title: "Ошибка удаления",
        status: "error",
        duration: 3000,
      });
    }
  };

  const handleCopyUrl = (url) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(url);
    }
    toast({
      title: "URL скопирован",
      description: url,
      status: "success",
      duration: 2500,
    });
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
            Медиабиблиотека
          </Heading>
          <Text color="#6B6154" fontSize="sm" mt={1}>
            Хранилище загруженных изображений и прямых ссылок для сайта
          </Text>
        </Box>

        <Box>
          <Input
            type="file"
            ref={fileInputRef}
            display="none"
            onChange={handleFileChange}
            accept="image/*"
          />
          <Button
            bg="#981509"
            color="#FFFFFF"
            borderRadius="10px"
            px={4}
            _hover={{ bg: "#7C1006" }}
            onClick={handleUploadClick}
            loading={isUploading}
          >
            <Flex align="center" gap={1.5}>
              <Box
                as="span"
                className="material-symbols-outlined"
                fontSize="19px"
              >
                upload_file
              </Box>
              <Text>Загрузить файл</Text>
            </Flex>
          </Button>
        </Box>
      </Flex>

      <Box
        bg="#FFFFFF"
        p={5}
        borderRadius="14px"
        border="1px solid #E7E0D2"
        boxShadow="0 2px 10px -4px rgba(51, 43, 31, 0.05)"
      >
        {isLoading ? (
          <Flex justify="center" p={12}>
            <Spinner size="lg" color="#981509" />
          </Flex>
        ) : media.length === 0 ? (
          <Box textAlign="center" py={12}>
            <Box
              as="span"
              className="material-symbols-outlined"
              fontSize="44px"
              color="#D5CAB6"
              mb={2}
              display="block"
            >
              perm_media
            </Box>
            <Text color="#6B6154" fontSize="sm">
              Нет загруженных файлов
            </Text>
          </Box>
        ) : (
          <SimpleGrid columns={{ base: 2, md: 4, lg: 5 }} gap={4}>
            {media.map((item) => {
              const API_URL =
                process.env.NEXT_PUBLIC_API_URL ||
                "https://api.new-generation-school.uz/api";
              const BASE_URL = API_URL.replace(/\/api\/?$/, "");
              const fullUrl = item.url.startsWith("/")
                ? `${BASE_URL}${item.url}`
                : item.url;

              return (
                <Box
                  key={item.id}
                  border="1px solid #E7E0D2"
                  borderRadius="12px"
                  overflow="hidden"
                  position="relative"
                  bg="#FFFFFF"
                  transition="all 0.2s ease"
                  _hover={{ borderColor: "#D5CAB6" }}
                >
                  <Box
                    h="150px"
                    bg="#F8F4EA"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    p={2}
                  >
                    <Image
                      src={fullUrl}
                      alt={item.alt || item.filename}
                      objectFit="contain"
                      w="full"
                      h="full"
                    />
                  </Box>
                  <Box p={2.5} bg="#FAF9F6" borderTop="1px solid #E7E0D2">
                    <Text
                      fontSize="xs"
                      fontWeight="600"
                      color="#332B1F"
                      truncate
                      title={item.filename}
                    >
                      {item.filename}
                    </Text>
                    <Text
                      fontSize="11px"
                      color="#938879"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {(item.size / 1024).toFixed(1)} KB
                    </Text>
                  </Box>

                  <Flex position="absolute" top={2} right={2} gap={1}>
                    <IconButton
                      aria-label="Скопировать URL"
                      size="xs"
                      bg="rgba(255, 255, 255, 0.94)"
                      color="#332B1F"
                      border="1px solid #E7E0D2"
                      borderRadius="8px"
                      _hover={{ bg: "#F3EAD6" }}
                      onClick={() => handleCopyUrl(item.url)}
                    >
                      <Box
                        as="span"
                        className="material-symbols-outlined"
                        fontSize="15px"
                      >
                        content_copy
                      </Box>
                    </IconButton>
                    <IconButton
                      aria-label="Удалить файл"
                      size="xs"
                      bg="rgba(255, 255, 255, 0.94)"
                      color="#981509"
                      border="1px solid #E8B4AF"
                      borderRadius="8px"
                      _hover={{ bg: "#981509", color: "#FFFFFF" }}
                      onClick={() => handleDelete(item.id)}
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
                </Box>
              );
            })}
          </SimpleGrid>
        )}
      </Box>

      <AdminToast toastData={toastData} />
    </Box>
  );
}
