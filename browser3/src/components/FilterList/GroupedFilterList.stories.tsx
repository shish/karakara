import { useState } from "react";
import preview from "../../../.storybook/preview";
import { GroupedFilterList } from "./GroupedFilterList";

const meta = preview.meta({
    title: "Components/GroupedFilterList",
    component: GroupedFilterList,
    parameters: {
        layout: "padded",
    },
    tags: ["autodocs"],
});

function GroupedFilterListWrapper(props: any) {
    const [filters, setFilters] = useState<string[]>([]);
    const [expanded, setExpanded] = useState<string | null>(null);

    return (
        <div>
            <GroupedFilterList
                {...props}
                expanded={expanded}
                setExpanded={setExpanded}
                setFilters={setFilters}
            />
            <div style={{ marginTop: "1em", padding: "1em" }}>
                <strong>Expanded group:</strong> {expanded || "none"}
                {filters.length > 0 && (
                    <>
                        <br />
                        <strong>Selected filters:</strong>
                        <ul>
                            {filters.map((filter) => (
                                <li key={filter}>{filter}</li>
                            ))}
                        </ul>
                    </>
                )}
            </div>
        </div>
    );
}

export const Default = meta.story({
    render: (props) => <GroupedFilterListWrapper {...props} />,
    args: {
        heading: "Genre",
        filters: {
            Rock: {
                "The Beatles": 45,
                Queen: 38,
                "David Bowie": 32,
                "The Rolling Stones": 28,
            },
            Pop: {
                "Michael Jackson": 42,
                Madonna: 35,
                Prince: 28,
            },
            Metal: {
                "Iron Maiden": 25,
                "Black Sabbath": 20,
                Metallica: 18,
            },
            Jazz: {
                "Miles Davis": 15,
                "John Coltrane": 12,
                "Billie Holiday": 10,
            },
        },
        expanded: null,
        setExpanded: () => {},
        setFilters: () => {},
    },
});
