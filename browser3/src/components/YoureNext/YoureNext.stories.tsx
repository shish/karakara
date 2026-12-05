import { ClientContext } from "@/providers/client";
import { ServerContext } from "@/providers/server";
import type { QueueItem, Track } from "@/types";
import preview from "../../../.storybook/preview";
import { YoureNext } from "./YoureNext";

const meta = preview.meta({
    title: "Components/YoureNext",
    component: YoureNext,
    parameters: {
        layout: "padded",
    },
    tags: ["autodocs"],
});

const mockTracks: Record<string, Track> = {
    "track-1": {
        id: "track-1",
        duration: 213,
        tags: {
            title: ["Never Gonna Give You Up"],
            category: ["Pop"],
            vocaltrack: ["on"],
            artist: ["Rick Astley"],
        },
        attachments: {
            video: [],
            image: [],
            subtitle: [],
        },
    },
    "track-2": {
        id: "track-2",
        duration: 180,
        tags: {
            title: ["Bohemian Rhapsody"],
            category: ["Pop"],
            vocaltrack: ["on"],
            artist: ["Queen"],
        },
        attachments: {
            video: [],
            image: [],
            subtitle: [],
        },
    },
    "track-3": {
        id: "track-3",
        duration: 195,
        tags: {
            title: ["Take On Me"],
            category: ["Pop"],
            vocaltrack: ["on"],
            artist: ["a-ha"],
        },
        attachments: {
            video: [],
            image: [],
            subtitle: [],
        },
    },
};

const createQueueItem = (
    id: number,
    trackId: string,
    performerName: string,
    sessionId: string,
): QueueItem => ({
    id,
    performer_name: performerName,
    session_id: sessionId,
    start_time: Date.now() / 1000,
    track_duration: mockTracks[trackId].duration,
    track_id: trackId,
    video_variant: "default",
    subtitle_variant: "default",
});

export const YourSongIsUpNow = meta.story({
    args: {
        queue: [
            createQueueItem(1, "track-1", "Current User", "session-123"),
            createQueueItem(2, "track-2", "Another User", "session-456"),
            createQueueItem(3, "track-3", "Third User", "session-789"),
        ],
    },
    decorators: [
        (Story) => {
            // Mock the useApi hook by setting the session cookie
            document.cookie = "kksid=session-123";
            return (
                <ServerContext value={{ tracks: mockTracks } as any}>
                    <ClientContext
                        value={{ performerName: "Current User" } as any}
                    >
                        <Story />
                    </ClientContext>
                </ServerContext>
            );
        },
    ],
});

export const YourSongIsUpNext = meta.story({
    args: {
        queue: [
            createQueueItem(1, "track-2", "Another User", "session-456"),
            createQueueItem(2, "track-1", "Current User", "session-123"),
            createQueueItem(3, "track-3", "Third User", "session-789"),
        ],
    },
    decorators: [
        (Story) => {
            document.cookie = "kksid=session-123";
            return (
                <ServerContext value={{ tracks: mockTracks } as any}>
                    <ClientContext
                        value={{ performerName: "Current User" } as any}
                    >
                        <Story />
                    </ClientContext>
                </ServerContext>
            );
        },
    ],
});

export const NoUserSongs = meta.story({
    args: {
        queue: [
            createQueueItem(1, "track-2", "Another User", "session-456"),
            createQueueItem(2, "track-3", "Third User", "session-789"),
        ],
    },
    decorators: [
        (Story) => {
            document.cookie = "kksid=session-123";
            return (
                <ServerContext value={{ tracks: mockTracks } as any}>
                    <ClientContext
                        value={{ performerName: "Current User" } as any}
                    >
                        <Story />
                    </ClientContext>
                </ServerContext>
            );
        },
    ],
});

export const EmptyQueue = meta.story({
    args: {
        queue: [],
    },
    decorators: [
        (Story) => {
            document.cookie = "kksid=session-123";
            return (
                <ServerContext value={{ tracks: mockTracks } as any}>
                    <ClientContext
                        value={{ performerName: "Current User" } as any}
                    >
                        <Story />
                    </ClientContext>
                </ServerContext>
            );
        },
    ],
});

export const MatchByPerformerName = meta.story({
    args: {
        queue: [
            createQueueItem(1, "track-2", "Another User", "session-456"),
            createQueueItem(2, "track-1", "Current User", "session-different"),
            createQueueItem(3, "track-3", "Third User", "session-789"),
        ],
    },
    decorators: [
        (Story) => {
            document.cookie = "kksid=session-123";
            return (
                <ServerContext value={{ tracks: mockTracks } as any}>
                    <ClientContext
                        value={{ performerName: "Current User" } as any}
                    >
                        <Story />
                    </ClientContext>
                </ServerContext>
            );
        },
    ],
});
