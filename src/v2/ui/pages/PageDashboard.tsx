"use client";

import React from "react";
import { Card, Title, Text, Container, Stack } from "@mantine/core";
import { useOngokuApp } from "../../providers/index-client";
import { SafeMantineProvider } from "../../providers/SafeMantineProvider";

export const PageDashboard = () => {

  // Get app state from AppProvider
  const { appInfo } = useOngokuApp();
  if (!appInfo) {
    throw new Error("App not initialized");
  }

  // Success state - Ongoku app is loaded
  return (
    <SafeMantineProvider>
      <Container size="sm" className="py-20">
        <Card withBorder shadow="sm" p="xl">
          <Stack align="center" gap="md">
            <Title order={2} ta="center" mt="sm">
              Welcome to the Dashboard!
            </Title>
            <Text ta="center">
              You have successfully accessed the Dashboard
            </Text>

            {/* App Information Section */}
            <Card withBorder w="100%" mt="md" p="xl" radius="md">
              <Stack gap="md">
                <Title order={3}>App Information</Title>
                <Text>App Name: {appInfo.getName().toCapital()}</Text>
                <Text>Friendly Name: {appInfo.getNameFriendly()}</Text>
                <Text>Services: {appInfo.services.length}</Text>
                <Text>Entities: {appInfo.entityInfos.length}</Text>
                <Text>Types: {appInfo.typeInfos.length}</Text>
                <Text>Methods: {appInfo.methods.length}</Text>
              </Stack>
            </Card>

            {/* Display services if available */}
            {appInfo.services.length > 0 && (
              <Card withBorder w="100%" mt="md" p="xl" radius="md">
                <Stack gap="md">
                  <Title order={3}>
                    Services ({appInfo.services.length})
                  </Title>
                  {appInfo.services.slice(0, 5).map((service, index) => (
                    <Card key={index} withBorder p="md" radius="md">
                      <Text>{service.namespace.service?.toCapital()}</Text>
                    </Card>
                  ))}
                  {appInfo.services.length > 5 && (
                    <Text c="dimmed" ta="center">
                      And {appInfo.services.length - 5} more services...
                    </Text>
                  )}
                </Stack>
              </Card>
            )}

            {/* Display entities if available */}
            {appInfo.entityInfos.length > 0 && (
              <Card withBorder w="100%" mt="md" p="xl" radius="md">
                <Stack gap="md">
                  <Title order={3}>
                    Entities ({appInfo.entityInfos.length})
                  </Title>
                  {appInfo.entityInfos.slice(0, 5).map((entity, index) => (
                    <Card key={index} withBorder p="md" radius="md">
                      <Text>{entity.namespace.entity?.toCapital()}</Text>
                    </Card>
                  ))}
                  {appInfo.entityInfos.length > 5 && (
                    <Text c="dimmed" ta="center">
                      And {appInfo.entityInfos.length - 5} more entities...
                    </Text>
                  )}
                </Stack>
              </Card>
            )}
          </Stack>
        </Card>
      </Container>
    </SafeMantineProvider>
  );
};
