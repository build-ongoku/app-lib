"use client";
import React from "react";
import { Card, Title, Text, Container, Stack } from "@mantine/core";
import { useOngokuApp } from "../../providers/index-client";
import { SafeMantineProvider } from "../../providers/SafeMantineProvider";
export var PageDashboard = function () {
    // Get app state from AppProvider
    var appInfo = useOngokuApp().appInfo;
    if (!appInfo) {
        throw new Error("App not initialized");
    }
    // Success state - Ongoku app is loaded
    return (React.createElement(SafeMantineProvider, null,
        React.createElement(Container, { size: "sm", className: "py-20" },
            React.createElement(Card, { withBorder: true, shadow: "sm", p: "xl" },
                React.createElement(Stack, { align: "center", gap: "md" },
                    React.createElement(Title, { order: 2, ta: "center", mt: "sm" }, "Welcome to the Dashboard!"),
                    React.createElement(Text, { ta: "center" }, "You have successfully accessed the Dashboard"),
                    React.createElement(Card, { withBorder: true, w: "100%", mt: "md", p: "xl", radius: "md" },
                        React.createElement(Stack, { gap: "md" },
                            React.createElement(Title, { order: 3 }, "App Information"),
                            React.createElement(Text, null,
                                "App Name: ",
                                appInfo.getName().toCapital()),
                            React.createElement(Text, null,
                                "Friendly Name: ",
                                appInfo.getNameFriendly()),
                            React.createElement(Text, null,
                                "Services: ",
                                appInfo.services.length),
                            React.createElement(Text, null,
                                "Entities: ",
                                appInfo.entityInfos.length),
                            React.createElement(Text, null,
                                "Types: ",
                                appInfo.typeInfos.length),
                            React.createElement(Text, null,
                                "Methods: ",
                                appInfo.methods.length))),
                    appInfo.services.length > 0 && (React.createElement(Card, { withBorder: true, w: "100%", mt: "md", p: "xl", radius: "md" },
                        React.createElement(Stack, { gap: "md" },
                            React.createElement(Title, { order: 3 },
                                "Services (",
                                appInfo.services.length,
                                ")"),
                            appInfo.services.slice(0, 5).map(function (service, index) {
                                var _a;
                                return (React.createElement(Card, { key: index, withBorder: true, p: "md", radius: "md" },
                                    React.createElement(Text, null, (_a = service.namespace.service) === null || _a === void 0 ? void 0 : _a.toCapital())));
                            }),
                            appInfo.services.length > 5 && (React.createElement(Text, { c: "dimmed", ta: "center" },
                                "And ",
                                appInfo.services.length - 5,
                                " more services..."))))),
                    appInfo.entityInfos.length > 0 && (React.createElement(Card, { withBorder: true, w: "100%", mt: "md", p: "xl", radius: "md" },
                        React.createElement(Stack, { gap: "md" },
                            React.createElement(Title, { order: 3 },
                                "Entities (",
                                appInfo.entityInfos.length,
                                ")"),
                            appInfo.entityInfos.slice(0, 5).map(function (entity, index) {
                                var _a;
                                return (React.createElement(Card, { key: index, withBorder: true, p: "md", radius: "md" },
                                    React.createElement(Text, null, (_a = entity.namespace.entity) === null || _a === void 0 ? void 0 : _a.toCapital())));
                            }),
                            appInfo.entityInfos.length > 5 && (React.createElement(Text, { c: "dimmed", ta: "center" },
                                "And ",
                                appInfo.entityInfos.length - 5,
                                " more entities..."))))))))));
};
