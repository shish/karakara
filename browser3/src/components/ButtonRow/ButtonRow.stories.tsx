import { faPlay } from "@fortawesome/free-solid-svg-icons";
import { FAIcon } from "@shish2k/react-faicon";
import preview from "../../../.storybook/preview";
import { ButtonRow } from "./ButtonRow";

const meta = preview.meta({
    title: "Components/ButtonRow",
    component: ButtonRow,
    parameters: {
        layout: "padded",
    },
    tags: ["autodocs"],
});

export const SingleButton = meta.story({
    args: {
        children: <button>Single Button</button>,
    },
});

export const ManyButtons = meta.story({
    args: {
        children: (
            <>
                <button>Action 1</button>
                <a className="button">Action 2</a>
                <button>
                    <FAIcon icon={faPlay} />
                </button>
                <button>Action 4</button>
                <button disabled={true}>Action 5</button>
            </>
        ),
    },
});

export const OneLongItem = meta.story({
    args: {
        children: (
            <>
                <button>One button with several words</button>
                <a className="button">LongWoooooooooooooord</a>
                <button>
                    <FAIcon icon={faPlay} />
                </button>
            </>
        ),
    },
});
