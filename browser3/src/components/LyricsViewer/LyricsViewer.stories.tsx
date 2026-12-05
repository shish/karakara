import { List } from "@/components";
import type { Track } from "@/types";
import { tracks } from "@/utils/test_data";
import preview from "../../../.storybook/preview";
import { LyricsViewer } from "./LyricsViewer";

const mockTrack: Track = tracks["track_id_1"];

const meta = preview.meta({
    title: "Components/LyricsViewer",
    component: LyricsViewer,
    parameters: {
        layout: "padded",
    },
    tags: ["autodocs"],
    argTypes: {
        variant: {
            control: "select",
            options: [
                ...new Set(
                    mockTrack.attachments.subtitle?.map((s) => s.variant),
                ),
            ],
            description: "Subtitle variant to display",
        },
    },
});

export const Default = meta.story({
    args: {
        track: mockTrack,
        variant: "Japanese",
        listItem: false,
    },
});

export const AsListItem = meta.story({
    args: {
        track: mockTrack,
        variant: "English",
        listItem: true,
    },
    decorators: [
        (Story) => (
            <List>
                <Story />
            </List>
        ),
    ],
});

export const NoLyrics = meta.story({
    args: {
        track: {
            ...mockTrack,
            attachments: {
                ...mockTrack.attachments,
                subtitle: [],
            },
        },
        variant: "English",
        listItem: false,
    },
});
