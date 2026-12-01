"use client";

import { Box, Text } from "@chakra-ui/react";
import { useState, useCallback, useRef } from "react";

export function useAdminToast() {
  const [toastData, setToastData] = useState(null);
  const timerRef = useRef(null);

  const showToast = useCallback(
    ({ title, description, status = "success", duration = 3000 }) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      setToastData({ title, description, status });
      timerRef.current = setTimeout(() => {
        setToastData(null);
      }, duration);
    },
    []
  );

  return { toast: showToast, toastData };
}

export default function AdminToast({ toastData, toast }) {
  const data = toastData || toast;
  if (!data) return null;

  const isError = data.status === "error";
  const isWarning = data.status === "warning";
  const isInfo = data.status === "info";

  const accentColor = isError
    ? "#981509"
    : isWarning
      ? "#9A5B13"
      : isInfo
        ? "#D5CAB6"
        : "#1F6E43";

  const iconBg = isError
    ? "rgba(152, 21, 9, 0.25)"
    : isWarning
      ? "rgba(154, 91, 19, 0.25)"
      : isInfo
        ? "rgba(243, 234, 214, 0.16)"
        : "rgba(31, 110, 67, 0.25)";

  const iconColor = isError
    ? "#F6B4AE"
    : isWarning
      ? "#F5D099"
      : isInfo
        ? "#F3EAD6"
        : "#8CE0B1";

  const iconName = isError
    ? "error"
    : isWarning
      ? "warning"
      : isInfo
        ? "info"
        : "check_circle";

  return (
    <Box
      position="fixed"
      bottom={6}
      right={6}
      zIndex={99999}
      bg="#332B1F"
      border="1px solid"
      borderColor="#4E4333"
      borderLeftWidth="4px"
      borderLeftColor={accentColor}
      color="#FAF9F6"
      px={4}
      py={3.5}
      borderRadius="14px"
      boxShadow="0 20px 38px -12px rgba(51, 43, 31, 0.42)"
      display="flex"
      alignItems="center"
      gap={3.5}
      maxW="md"
      minW="280px"
    >
      <Box
        w="34px"
        h="34px"
        borderRadius="10px"
        bg={iconBg}
        display="flex"
        alignItems="center"
        justifyContent="center"
        flexShrink={0}
      >
        <Box
          as="span"
          className="material-symbols-outlined"
          color={iconColor}
          fontSize="20px"
        >
          {iconName}
        </Box>
      </Box>
      <Box flex={1}>
        <Text fontWeight="600" fontSize="sm" color="#FFFFFF" lineHeight="1.35">
          {data.title}
        </Text>
        {data.description && (
          <Text fontSize="xs" color="#D5CAB6" mt={0.5} lineHeight="1.4">
            {data.description}
          </Text>
        )}
      </Box>
    </Box>
  );
}
