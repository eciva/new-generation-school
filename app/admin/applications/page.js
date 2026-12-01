"use client";

import {
  Box,
  Heading,
  Text,
  Flex,
  Badge,
  Button,
  HStack,
  VStack,
  Grid,
  Input,
  Spinner,
} from "@chakra-ui/react";
import { useState, useEffect, useCallback } from "react";
import { applicationsService } from "@/utils/api";
import AdminToast, { useAdminToast } from "@/components/admin/AdminToast";

export default function AdminApplicationsPage() {
  const [errorMessage, setErrorMessage] = useState("");
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [meta, setMeta] = useState({ page: 1, total: 0, newCount: 0 });
  const [selectedApp, setSelectedApp] = useState(null);
  const { toast, toastData } = useAdminToast();

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setErrorMessage("");
    try {
      const params = {};
      if (statusFilter !== "all") params.status = statusFilter;
      if (search.trim()) params.search = search.trim();
      const res = await applicationsService.getAllApplications(params);
      const list = res.data || [];
      setApplications(list);
      setMeta(
        res.meta || {
          page: 1,
          total: list.length,
          newCount: list.filter((a) => a.status === "NEW").length,
        }
      );
    } catch (err) {
      console.error("Failed to load applications", err);
      setApplications([]);
      setErrorMessage(
        err?.response?.status === 401
          ? "Сессия истекла. Пожалуйста, выполните повторный вход в админ-панель."
          : "Не удалось подключиться к серверу заявок. Проверьте соединение."
      );
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadApplications();
    }, 250);
    return () => clearTimeout(timer);
  }, [loadApplications]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await applicationsService.updateStatus(id, newStatus);
      toast({
        title: "Статус успешно обновлен",
        status: "success",
        duration: 2500,
      });
      loadApplications();
    } catch (err) {
      console.error("Failed to update status", err);
      toast({
        title: "Ошибка обновления статуса",
        status: "error",
        duration: 3000,
      });
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Вы уверены, что хотите удалить эту заявку?")) return;
    try {
      await applicationsService.deleteApplication(id);
      toast({
        title: "Заявка удалена",
        status: "info",
        duration: 2500,
      });
      if (selectedApp?.id === id) setSelectedApp(null);
      loadApplications();
    } catch (err) {
      console.error("Failed to delete application", err);
      toast({
        title: "Ошибка удаления заявки",
        status: "error",
        duration: 3000,
      });
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "NEW":
        return (
          <Badge
            bg="#FBF1F0"
            color="#981509"
            border="1px solid #E8B4AF"
            px={2.5}
            py={0.5}
            borderRadius="full"
            fontWeight="700"
            fontSize="xs"
          >
            Новая
          </Badge>
        );
      case "CONTACTED":
        return (
          <Badge
            bg="#FDF6E9"
            color="#9A5B13"
            border="1px solid #EED8AE"
            px={2.5}
            py={0.5}
            borderRadius="full"
            fontWeight="700"
            fontSize="xs"
          >
            В обработке
          </Badge>
        );
      case "RESOLVED":
        return (
          <Badge
            bg="#EEF7F2"
            color="#1F6E43"
            border="1px solid #C6E6D4"
            px={2.5}
            py={0.5}
            borderRadius="full"
            fontWeight="700"
            fontSize="xs"
          >
            Завершена
          </Badge>
        );
      case "ARCHIVED":
        return (
          <Badge
            bg="#F8F4EA"
            color="#6B6154"
            border="1px solid #E7E0D2"
            px={2.5}
            py={0.5}
            borderRadius="full"
            fontWeight="700"
            fontSize="xs"
          >
            В архиве
          </Badge>
        );
      default:
        return (
          <Badge
            bg="#F8F4EA"
            color="#6B6154"
            px={2.5}
            py={0.5}
            borderRadius="full"
            fontSize="xs"
          >
            {status}
          </Badge>
        );
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case "admission":
        return "Поступление";
      case "consultation":
        return "Консультация";
      case "tour":
        return "Экскурсия";
      case "question":
        return "Вопрос";
      default:
        return type || "Заявка";
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Box>
      {/* Header */}
      <Flex
        justify="space-between"
        align="center"
        mb={6}
        flexWrap="wrap"
        gap={4}
      >
        <Box>
          <HStack gap={3} flexWrap="wrap">
            <Heading
              size="lg"
              fontFamily="heading"
              fontWeight="700"
              color="#332B1F"
              letterSpacing="-0.02em"
            >
              Заявки и обращения
            </Heading>
            {meta.newCount > 0 && (
              <Badge
                bg="#FBF1F0"
                color="#981509"
                border="1px solid #E8B4AF"
                fontSize="xs"
                px={3}
                py={1}
                borderRadius="full"
                fontWeight="700"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                +{meta.newCount} новых
              </Badge>
            )}
          </HStack>
          <Text color="#6B6154" fontSize="sm" mt={1}>
            Все обращения родителей и кандидатов, поступившие с сайта
          </Text>
        </Box>

        <Button
          onClick={loadApplications}
          bg="#FFFFFF"
          color="#332B1F"
          border="1px solid #E7E0D2"
          borderRadius="10px"
          size="sm"
          px={4}
          _hover={{ bg: "#F8F4EA", borderColor: "#D5CAB6" }}
        >
          <Flex align="center" gap={1.5}>
            <Box
              as="span"
              className="material-symbols-outlined"
              fontSize="17px"
              color="#981509"
            >
              refresh
            </Box>
            <Text>Обновить</Text>
          </Flex>
        </Button>
      </Flex>

      {errorMessage && (
        <Flex
          align="center"
          gap={2.5}
          mb={6}
          p={3.5}
          borderRadius="12px"
          bg="#FBF1F0"
          border="1px solid #E8B4AF"
          color="#981509"
          fontSize="sm"
          fontWeight="500"
        >
          <Box
            as="span"
            className="material-symbols-outlined"
            fontSize="20px"
            flexShrink={0}
          >
            warning
          </Box>
          <Text>{errorMessage}</Text>
        </Flex>
      )}

      {/* Filter and Search Bar */}
      <Flex
        bg="#FFFFFF"
        p={4}
        borderRadius="14px"
        border="1px solid #E7E0D2"
        mb={5}
        justify="space-between"
        align="center"
        gap={4}
        flexWrap="wrap"
      >
        <HStack gap={1.5} overflowX="auto">
          {[
            { id: "all", label: `Все (${meta.total})` },
            { id: "NEW", label: "Новые" },
            { id: "CONTACTED", label: "В обработке" },
            { id: "RESOLVED", label: "Завершенные" },
          ].map((tab) => {
            const active = statusFilter === tab.id;
            return (
              <Button
                key={tab.id}
                size="sm"
                borderRadius="10px"
                bg={active ? "#332B1F" : "transparent"}
                color={active ? "#FFFFFF" : "#6B6154"}
                fontWeight={active ? "600" : "500"}
                _hover={{ bg: active ? "#4A3F2F" : "#FAF9F6", color: active ? "#FFFFFF" : "#332B1F" }}
                onClick={() => setStatusFilter(tab.id)}
              >
                {tab.label}
              </Button>
            );
          })}
        </HStack>

        <Box w={{ base: "full", md: "290px" }} position="relative">
          <Box
            as="span"
            className="material-symbols-outlined"
            position="absolute"
            left="12px"
            top="50%"
            transform="translateY(-50%)"
            color="#938879"
            fontSize="18px"
            zIndex={2}
            pointerEvents="none"
          >
            search
          </Box>
          <Input
            placeholder="Поиск по имени или телефону..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            size="sm"
            h="38px"
            pl="38px"
            bg="#FAF9F6"
            border="1px solid #E7E0D2"
            borderRadius="10px"
            color="#332B1F"
            _placeholder={{ color: "#938879" }}
            _focus={{ borderColor: "#332B1F", bg: "#FFFFFF", outline: "none" }}
          />
        </Box>
      </Flex>

      {/* Table */}
      <Box
        bg="#FFFFFF"
        borderRadius="14px"
        border="1px solid #E7E0D2"
        overflow="hidden"
        boxShadow="0 2px 10px -4px rgba(51, 43, 31, 0.05)"
      >
        {loading ? (
          <Flex justify="center" align="center" h="250px">
            <Spinner size="lg" color="#981509" />
          </Flex>
        ) : applications.length === 0 ? (
          <Box textAlign="center" py={14} px={4}>
            <Box
              as="span"
              className="material-symbols-outlined"
              fontSize="44px"
              color="#D5CAB6"
              mb={2}
              display="block"
            >
              inbox
            </Box>
            <Text color="#6B6154" fontSize="sm">
              Заявок пока нет или они не найдены по текущему фильтру
            </Text>
          </Box>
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
                  <th style={{ padding: "13px 16px", fontWeight: 600 }}>Дата</th>
                  <th style={{ padding: "13px 16px", fontWeight: 600 }}>
                    Родитель / Контакт
                  </th>
                  <th style={{ padding: "13px 16px", fontWeight: 600 }}>Цель</th>
                  <th style={{ padding: "13px 16px", fontWeight: 600 }}>Класс</th>
                  <th style={{ padding: "13px 16px", fontWeight: 600 }}>
                    Сообщение
                  </th>
                  <th style={{ padding: "13px 16px", fontWeight: 600 }}>Статус</th>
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
                {applications.map((app) => (
                  <tr
                    key={app.id}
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
                        whiteSpace: "nowrap",
                        fontSize: "12px",
                        color: "#938879",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {formatDate(app.createdAt)}
                    </td>

                    <td style={{ padding: "14px 16px" }}>
                      <Text fontWeight="600" color="#332B1F" fontSize="sm">
                        {app.fullName}
                      </Text>
                      <Text
                        color="#6B6154"
                        fontSize="xs"
                        fontWeight="500"
                        userSelect="all"
                        style={{ fontVariantNumeric: "tabular-nums" }}
                      >
                        {app.phone}
                      </Text>
                      {app.email && (
                        <Text fontSize="11px" color="#938879">
                          {app.email}
                        </Text>
                      )}
                    </td>

                    <td style={{ padding: "14px 16px" }}>
                      <Badge
                        bg="#F3EAD6"
                        color="#332B1F"
                        px={2.5}
                        py={0.5}
                        borderRadius="6px"
                        fontSize="xs"
                        fontWeight="600"
                      >
                        {getTypeLabel(app.type)}
                      </Badge>
                    </td>

                    <td
                      style={{
                        padding: "14px 16px",
                        fontSize: "13px",
                        color: "#332B1F",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {app.childGrade || "—"}
                    </td>

                    <td style={{ padding: "14px 16px", maxWidth: "260px" }}>
                      <Text
                        fontSize="xs"
                        color="#6B6154"
                        lineClamp={2}
                        cursor="pointer"
                        onClick={() => setSelectedApp(app)}
                        _hover={{ color: "#981509" }}
                      >
                        {app.message || "Без комментария"}
                      </Text>
                    </td>

                    <td style={{ padding: "14px 16px" }}>
                      <select
                        style={{
                          fontSize: "12px",
                          padding: "5px 10px",
                          borderRadius: "8px",
                          border: "1px solid #E7E0D2",
                          background: "#FAF9F6",
                          color: "#332B1F",
                          cursor: "pointer",
                          outline: "none",
                          fontWeight: 500,
                        }}
                        value={app.status}
                        onChange={(e) =>
                          handleStatusChange(app.id, e.target.value)
                        }
                      >
                        <option value="NEW">Новая</option>
                        <option value="CONTACTED">В обработке</option>
                        <option value="RESOLVED">Завершена</option>
                        <option value="ARCHIVED">В архиве</option>
                      </select>
                    </td>

                    <td style={{ padding: "14px 16px", textAlign: "right" }}>
                      <HStack gap={1.5} justify="flex-end">
                        <Button
                          size="xs"
                          bg="#FFFFFF"
                          color="#332B1F"
                          border="1px solid #E7E0D2"
                          borderRadius="8px"
                          _hover={{ bg: "#F3EAD6" }}
                          onClick={() => setSelectedApp(app)}
                        >
                          Детали
                        </Button>
                        <Button
                          size="xs"
                          bg="transparent"
                          color="#981509"
                          borderRadius="8px"
                          _hover={{ bg: "#FBF1F0" }}
                          onClick={() => handleDelete(app.id)}
                        >
                          Удалить
                        </Button>
                      </HStack>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Box>
        )}
      </Box>

      {/* Detail Overlay Panel */}
      {selectedApp && (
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
          onClick={() => setSelectedApp(null)}
        >
          <Box
            bg="#FFFFFF"
            borderRadius="16px"
            border="1px solid #E7E0D2"
            maxW="540px"
            w="full"
            boxShadow="0 24px 60px -15px rgba(51, 43, 31, 0.28)"
            overflow="hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Box h="4px" w="full" bg="#981509" />
            <Box p={6}>
              <Flex justify="space-between" align="center" mb={5}>
                <Heading
                  size="md"
                  fontFamily="heading"
                  fontWeight="700"
                  color="#332B1F"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  Заявка #{selectedApp.id}
                </Heading>
                <Button
                  size="xs"
                  bg="#FAF9F6"
                  color="#6B6154"
                  border="1px solid #E7E0D2"
                  borderRadius="8px"
                  _hover={{ bg: "#F3EAD6", color: "#332B1F" }}
                  onClick={() => setSelectedApp(null)}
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

              <VStack align="stretch" gap={4}>
                <Flex justify="space-between" align="center">
                  <Box>
                    <Text
                      fontSize="11px"
                      fontWeight="600"
                      textTransform="uppercase"
                      letterSpacing="0.06em"
                      color="#938879"
                    >
                      Дата отправки
                    </Text>
                    <Text
                      fontWeight="500"
                      fontSize="sm"
                      color="#332B1F"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {formatDate(selectedApp.createdAt)}
                    </Text>
                  </Box>
                  {getStatusBadge(selectedApp.status)}
                </Flex>

                <Box
                  p={4}
                  bg="#F8F4EA"
                  borderRadius="12px"
                  border="1px solid #E7E0D2"
                >
                  <Text
                    fontSize="11px"
                    fontWeight="600"
                    textTransform="uppercase"
                    letterSpacing="0.06em"
                    color="#938879"
                    mb={1}
                  >
                    Родитель / Контакт
                  </Text>
                  <Heading
                    size="sm"
                    fontFamily="heading"
                    color="#332B1F"
                    mb={2}
                  >
                    {selectedApp.fullName}
                  </Heading>
                  <Flex align="center" gap={2} color="#332B1F" mb={1}>
                    <Box
                      as="span"
                      className="material-symbols-outlined"
                      fontSize="16px"
                      color="#981509"
                    >
                      call
                    </Box>
                    <Text
                      fontWeight="600"
                      fontSize="sm"
                      userSelect="all"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {selectedApp.phone}
                    </Text>
                  </Flex>
                  {selectedApp.email && (
                    <Flex align="center" gap={2} color="#6B6154">
                      <Box
                        as="span"
                        className="material-symbols-outlined"
                        fontSize="16px"
                        color="#938879"
                      >
                        mail
                      </Box>
                      <Text fontSize="sm" userSelect="all">
                        {selectedApp.email}
                      </Text>
                    </Flex>
                  )}
                </Box>

                <Grid templateColumns="repeat(2, 1fr)" gap={3}>
                  <Box
                    p={3.5}
                    border="1px solid #E7E0D2"
                    borderRadius="10px"
                    bg="#FAF9F6"
                  >
                    <Text
                      fontSize="11px"
                      fontWeight="600"
                      textTransform="uppercase"
                      letterSpacing="0.06em"
                      color="#938879"
                    >
                      Цель обращения
                    </Text>
                    <Text fontWeight="600" fontSize="sm" color="#332B1F" mt={0.5}>
                      {getTypeLabel(selectedApp.type)}
                    </Text>
                  </Box>
                  <Box
                    p={3.5}
                    border="1px solid #E7E0D2"
                    borderRadius="10px"
                    bg="#FAF9F6"
                  >
                    <Text
                      fontSize="11px"
                      fontWeight="600"
                      textTransform="uppercase"
                      letterSpacing="0.06em"
                      color="#938879"
                    >
                      Класс ребенка
                    </Text>
                    <Text fontWeight="600" fontSize="sm" color="#332B1F" mt={0.5}>
                      {selectedApp.childGrade || "Не указан"}
                    </Text>
                  </Box>
                </Grid>

                <Box>
                  <Text
                    fontSize="11px"
                    fontWeight="600"
                    textTransform="uppercase"
                    letterSpacing="0.06em"
                    color="#938879"
                    mb={1.5}
                  >
                    Сообщение / Комментарий
                  </Text>
                  <Box
                    p={4}
                    bg="#FAF9F6"
                    border="1px solid #E7E0D2"
                    borderRadius="12px"
                    fontSize="sm"
                    color="#332B1F"
                    whiteSpace="pre-wrap"
                    lineHeight="1.6"
                  >
                    {selectedApp.message ||
                      "Клиент не оставил дополнительного комментария."}
                  </Box>
                </Box>

                <Flex
                  justify="space-between"
                  align="center"
                  pt={4}
                  borderTop="1px solid #E7E0D2"
                  gap={3}
                  flexWrap="wrap"
                >
                  <select
                    style={{
                      fontSize: "13px",
                      padding: "7px 12px",
                      borderRadius: "10px",
                      border: "1px solid #E7E0D2",
                      background: "#FAF9F6",
                      color: "#332B1F",
                      cursor: "pointer",
                      outline: "none",
                      width: "170px",
                      fontWeight: 500,
                    }}
                    value={selectedApp.status}
                    onChange={(e) => {
                      handleStatusChange(selectedApp.id, e.target.value);
                      setSelectedApp({ ...selectedApp, status: e.target.value });
                    }}
                  >
                    <option value="NEW">Новая</option>
                    <option value="CONTACTED">В обработке</option>
                    <option value="RESOLVED">Завершена</option>
                    <option value="ARCHIVED">В архиве</option>
                  </select>

                  <Button
                    size="sm"
                    bg="#981509"
                    color="#FFFFFF"
                    borderRadius="10px"
                    _hover={{ bg: "#7C1006" }}
                    onClick={() => {
                      if (typeof navigator !== "undefined" && navigator.clipboard) {
                        navigator.clipboard.writeText(selectedApp.phone);
                      }
                      toast({
                        title: `Номер ${selectedApp.phone} скопирован`,
                        status: "success",
                        duration: 2500,
                      });
                    }}
                  >
                    <Flex align="center" gap={1.5}>
                      <Box
                        as="span"
                        className="material-symbols-outlined"
                        fontSize="16px"
                      >
                        content_copy
                      </Box>
                      <Text>Скопировать номер</Text>
                    </Flex>
                  </Button>
                </Flex>
              </VStack>
            </Box>
          </Box>
        </Box>
      )}

      <AdminToast toastData={toastData} />
    </Box>
  );
}
