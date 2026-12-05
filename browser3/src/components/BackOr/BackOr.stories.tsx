import { PageContext } from "@/providers/page";
import preview from "../../../.storybook/preview";
import { BackOr } from "./BackOr";

const meta = preview.meta({
    title: "Components/BackOr",
    component: BackOr,
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
});

export const WithBack = meta.story({
    args: {
        to: "/test-room",
    },
    decorators: [
        (Story) => (
            <PageContext
                value={{
                    roomName: "test-room",
                    hasBack: true,
                    navigate: (() => {}) as any,
                }}
            >
                <Story />
            </PageContext>
        ),
    ],
});

export const WithoutBack = meta.story({
    args: {
        to: "/test-room",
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
                <Story />
            </PageContext>
        ),
    ],
});
