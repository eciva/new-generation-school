"use client";

import { Box, Button, Flex, Input, VStack, Heading, Text } from "@chakra-ui/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/utils/api";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    const cleanUser = username.trim();
    if (!cleanUser || !password) {
      setErrorMsg("Пожалуйста, заполните логин и пароль");
      return;
    }
    setIsLoading(true);

    try {
      await authService.login(cleanUser, password);
      router.push("/admin");
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Неверный логин или пароль";
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Flex
      minH="100vh"
      align="center"
      justify="center"
      bg="#FAF9F6"
      px={4}
      py={10}
      position="relative"
    >
      <Box
        w="full"
        maxW="440px"
        bg="#FFFFFF"
        borderRadius="16px"
        border="1px solid #E7E0D2"
        boxShadow="0 18px 45px -24px rgba(51, 43, 31, 0.18)"
        overflow="hidden"
        position="relative"
        zIndex={1}
      >
        {/* Top 6px Crimson Architectural Bar */}
        <Box h="6px" w="full" bg="#981509" />

        <Box p={{ base: 7, sm: 9 }}>
          <Flex align="center" gap={4} mb={7}>
            <Box
              as="img"
              src="/ngs-logo.png"
              alt="New Generation School"
              w="48px"
              h="48px"
              objectFit="contain"
              flexShrink={0}
            />
            <Box>
              <Heading
                size="md"
                fontFamily="heading"
                fontWeight="700"
                color="#332B1F"
                letterSpacing="-0.02em"
              >
                Панель администратора
              </Heading>
              <Text fontSize="sm" color="#6B6154" mt={0.5}>
                New Generation School — контур управления
              </Text>
            </Box>
          </Flex>

          <VStack gap={5} as="form" onSubmit={handleLogin} align="stretch">
            {errorMsg && (
              <Flex
                align="center"
                gap={2.5}
                w="full"
                p={3.5}
                bg="#FBF1F0"
                border="1px solid #E8B4AF"
                borderRadius="10px"
                color="#981509"
                fontSize="sm"
                fontWeight="500"
              >
                <Box
                  as="span"
                  className="material-symbols-outlined"
                  fontSize="18px"
                  flexShrink={0}
                >
                  error
                </Box>
                <Text>{errorMsg}</Text>
              </Flex>
            )}

            <Box w="full">
              <Text
                as="label"
                htmlFor="admin-username"
                display="block"
                mb={1.5}
                fontSize="xs"
                fontWeight="600"
                textTransform="uppercase"
                letterSpacing="0.06em"
                color="#6B6154"
              >
                Имя пользователя
              </Text>
              <Box position="relative">
                <Box
                  as="span"
                  className="material-symbols-outlined"
                  position="absolute"
                  left="13px"
                  top="50%"
                  transform="translateY(-50%)"
                  fontSize="18px"
                  color="#938879"
                  pointerEvents="none"
                  zIndex={2}
                >
                  person
                </Box>
                <Input
                  id="admin-username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Введите логин"
                  autoComplete="username"
                  required
                  pl="42px"
                  h="46px"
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
            </Box>

            <Box w="full">
              <Text
                as="label"
                htmlFor="admin-password"
                display="block"
                mb={1.5}
                fontSize="xs"
                fontWeight="600"
                textTransform="uppercase"
                letterSpacing="0.06em"
                color="#6B6154"
              >
                Пароль
              </Text>
              <Box position="relative">
                <Box
                  as="span"
                  className="material-symbols-outlined"
                  position="absolute"
                  left="13px"
                  top="50%"
                  transform="translateY(-50%)"
                  fontSize="18px"
                  color="#938879"
                  pointerEvents="none"
                  zIndex={2}
                >
                  lock
                </Box>
                <Input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                  pl="42px"
                  h="46px"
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
            </Box>

            <Button
              type="submit"
              w="full"
              h="46px"
              mt={1}
              bg="#981509"
              color="#FFFFFF"
              borderRadius="10px"
              fontWeight="600"
              fontSize="sm"
              _hover={{ bg: "#7C1006" }}
              loading={isLoading}
              disabled={isLoading}
            >
              <Flex align="center" gap={2}>
                <Text>{isLoading ? "Выполняется вход..." : "Войти в систему"}</Text>
                {!isLoading && (
                  <Box
                    as="span"
                    className="material-symbols-outlined"
                    fontSize="18px"
                  >
                    arrow_forward
                  </Box>
                )}
              </Flex>
            </Button>
          </VStack>
        </Box>
      </Box>
    </Flex>
  );
}
