import { useSubscription } from "@shish2k/react-mqtt";
import { ServerTimeContext } from "@shish2k/react-use-servertime";
import { createContext, useContext, useEffect, useState } from "react";

import { useApi } from "@/hooks/api";
import { useJsonStable } from "@/hooks/memo";
import type { QueueItem, Settings, Track, User } from "@/types";
import {
    current_and_future,
    get_default_settings,
    normalise_cmp,
    track_title,
} from "@/utils";
import { apply_hidden, apply_tags } from "@/utils/track_finder";
import { ClientContext } from "./client";
import { PageContext } from "./page";
import { ServerContext } from "./server";

export interface RoomContextType {
    trackList: Track[];
    isAdmin: boolean;
    queue: QueueItem[];
    fullQueue: QueueItem[];
    setOptimisticQueue: (q: QueueItem[] | null) => void;
    settings: Settings;
}

/* eslint-disable react-refresh/only-export-components */
export const RoomContext = createContext<RoomContextType>(
    {} as RoomContextType,
);

export function RoomProvider(props: any) {
    const { roomName, navigate } = useContext(PageContext);
    const { roomPassword } = useContext(ClientContext);
    const { tracks } = useContext(ServerContext);
    const { now } = useContext(ServerTimeContext);
    const [isAdmin, setIsAdmin] = useState<boolean>(false);
    const [fullQueue, setFullQueue] = useState<QueueItem[]>([]);
    const [optimisticQueue, setOptimisticQueue] = useState<QueueItem[] | null>(
        null,
    );
    const [settings, setSettings] = useState<Settings>(() =>
        get_default_settings(),
    );
    const { request, sessionId } = useApi();
    const newQueue = current_and_future(now, fullQueue);
    // newQueue changes every time `now` ticks, we only care if the _value_ changes
    const queue = useJsonStable(newQueue);

    useSubscription(`room/${roomName}/queue`, (pkt) => {
        console.groupCollapsed(`mqtt_msg(${pkt.topic})`);
        console.log(pkt.json());
        console.groupEnd();
        setOptimisticQueue(null);
        setFullQueue(pkt.json());
    });
    useSubscription(`room/${roomName}/settings`, (pkt) => {
        console.groupCollapsed(`mqtt_msg(${pkt.topic})`);
        console.log(pkt.json());
        console.groupEnd();
        setSettings(pkt.json());
    });

    const hiddenTags = settings.hidden_tags;
    const forcedTags = settings.forced_tags;
    // going from a dict of "all tracks known to the system" to a list of
    // "all tracks active for this room, sorted alphabetically" takes 15ms,
    // so the user can search within this pre-filtered / pre-sorted list (which
    // takes 1ms)
    let trackList = Object.values(tracks);
    if (hiddenTags) trackList = apply_hidden(trackList, hiddenTags);
    if (forcedTags) trackList = apply_tags(trackList, forcedTags);
    trackList = trackList.sort((a, b) =>
        normalise_cmp(track_title(a), track_title(b)),
    );

    useEffect(() => {
        request<User>({
            function: "login",
            options: {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    password: roomPassword,
                    create: roomPassword !== "",
                }),
            },
            onAction: (response) => {
                setIsAdmin(response.is_admin);
            },
            onException: () => {
                // request() function will already have shown an error,
                // so we just need to redirect to root
                void navigate("/");
            },
        });
    }, [roomName, roomPassword, request, navigate]);

    useEffect(() => {
        if (!sessionId) return;
        const an = {
            event: "open_room",
            app: "browser3",
            dev: process.env.NODE_ENV === "development",
            version: __BUILD_DATE__,
            admin: isAdmin,
            room: roomName,
        };
        request({
            url: `/api/misc/analytics.json`,
            options: {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(an),
            },
        });
    }, [request, roomName, isAdmin, sessionId]);

    const ctxVal: RoomContextType = {
        trackList,
        isAdmin,
        queue: optimisticQueue ?? queue,
        fullQueue,
        setOptimisticQueue,
        settings,
    };
    return <RoomContext value={ctxVal}>{props.children}</RoomContext>;
}
