import { Screen } from "@/components";
import { ClientContext } from "@/providers/client";
import { PageContext } from "@/providers/page";
import preview from "../../../.storybook/preview";
import { ConfigMenu } from "./ConfigMenu";

const meta = preview.meta({
    title: "Components/ConfigMenu",
    component: ConfigMenu,
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
});

export const Default = meta.story({
    parameters: {
        kkFullscreen: true,
        layout: "fullscreen",
    },
    decorators: [
        (Story) => (
            <PageContext
                value={{
                    roomName: "test-room",
                    hasBack: false,
                    navigate: (() => {}) as any,
                }}
            >
                <ClientContext
                    value={
                        {
                            roomPassword: "",
                            setRoomPassword: () => {},
                            booth: false,
                            setBooth: () => {},
                            setShowSettings: () => {},
                        } as any
                    }
                >
                    <Screen title="test"></Screen>
                    <Story />
                </ClientContext>
            </PageContext>
        ),
    ],
});

export const WithPassword = meta.story({
    decorators: [
        (Story) => (
            <PageContext
                value={{
                    roomName: "test-room",
                    hasBack: false,
                    navigate: (() => {}) as any,
                }}
            >
                <ClientContext
                    value={
                        {
                            roomPassword: "secret123",
                            setRoomPassword: () => {},
                            booth: false,
                            setBooth: () => {},
                            setShowSettings: () => {},
                        } as any
                    }
                >
                    <Story />
                </ClientContext>
            </PageContext>
        ),
    ],
});

export const BoothMode = meta.story({
    decorators: [
        (Story) => (
            <PageContext
                value={{
                    roomName: "test-room",
                    hasBack: false,
                    navigate: (() => {}) as any,
                }}
            >
                <ClientContext
                    value={
                        {
                            roomPassword: "",
                            setRoomPassword: () => {},
                            booth: true,
                            setBooth: () => {},
                            setShowSettings: () => {},
                        } as any
                    }
                >
                    <Story />
                </ClientContext>
            </PageContext>
        ),
    ],
});

export const Fullscreen = meta.story({
    decorators: [
        (Story) => (
            <PageContext
                value={{
                    roomName: "test-room",
                    hasBack: false,
                    navigate: (() => {}) as any,
                }}
            >
                <ClientContext
                    value={
                        {
                            roomPassword: "",
                            setRoomPassword: () => {},
                            booth: false,
                            setBooth: () => {},
                            setShowSettings: () => {},
                        } as any
                    }
                >
                    <Story />
                </ClientContext>
            </PageContext>
        ),
    ],
});

export const AllOptionsEnabled = meta.story({
    decorators: [
        (Story) => (
            <PageContext
                value={{
                    roomName: "test-room",
                    hasBack: false,
                    navigate: (() => {}) as any,
                }}
            >
                <ClientContext
                    value={
                        {
                            roomPassword: "mypassword",
                            setRoomPassword: () => {},
                            booth: true,
                            setBooth: () => {},
                            setShowSettings: () => {},
                        } as any
                    }
                >
                    <Story />
                </ClientContext>
            </PageContext>
        ),
    ],
});
