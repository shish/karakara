import { ButtonRow, Screen } from "@/components";
import { ClientContext } from "@/providers/client";
import preview from "../../../.storybook/preview";
import { Notification } from "./Notification";

import styles from "./Notification.module.scss";

const meta = preview.meta({
    title: "Components/Notification",
    component: Notification,
    parameters: {
        kkFullscreen: true,
        layout: "padded",
    },
    tags: ["autodocs"],
});

const testStyles = {
    position: "relative",
    marginBottom: "1rem",
    width: "20em",
} as React.CSSProperties;

export const ColourTest = meta.story({
    decorators: [
        () => (
            <Screen
                title="Notifications"
                footer={
                    <ButtonRow>
                        <button>Test Button 1</button>
                        <button>Test Button 2</button>
                    </ButtonRow>
                }
            >
                <div style={testStyles} className={`${styles.notification} ok`}>
                    OK Notification
                </div>
                <div
                    style={testStyles}
                    className={`${styles.notification} warning`}
                >
                    Warning Notification
                </div>
                <div
                    style={testStyles}
                    className={`${styles.notification} error`}
                >
                    Error Notification
                </div>
            </Screen>
        ),
    ],
});

export const Ok = meta.story({
    decorators: [
        (Story) => (
            <ClientContext
                value={
                    {
                        notification: {
                            text: "Operation completed successfully!",
                            style: "ok",
                        },
                        setNotification: () => {},
                    } as any
                }
            >
                <Story />
            </ClientContext>
        ),
    ],
});

export const Warning = meta.story({
    decorators: [
        (Story) => (
            <ClientContext
                value={
                    {
                        notification: {
                            text: "Warning: Your session is about to expire",
                            style: "warning",
                        },
                        setNotification: () => {},
                    } as any
                }
            >
                <Story />
            </ClientContext>
        ),
    ],
});

export const Error_ = meta.story({
    name: "Error",
    decorators: [
        (Story) => (
            <ClientContext
                value={
                    {
                        notification: {
                            text: "An error occurred. Please try again.",
                            style: "error",
                        },
                        setNotification: () => {},
                    } as any
                }
            >
                <Story />
            </ClientContext>
        ),
    ],
});

export const NoNotification = meta.story({
    decorators: [
        (Story) => (
            <ClientContext
                value={
                    {
                        notification: null,
                        setNotification: () => {},
                    } as any
                }
            >
                <Story />
            </ClientContext>
        ),
    ],
});

export const LongMessage = meta.story({
    decorators: [
        (Story) => (
            <ClientContext
                value={
                    {
                        notification: {
                            text: "This is a very long notification message that contains a lot of information and might wrap to multiple lines depending on the screen size.",
                            style: "ok",
                        },
                        setNotification: () => {},
                    } as any
                }
            >
                <Story />
            </ClientContext>
        ),
    ],
});
