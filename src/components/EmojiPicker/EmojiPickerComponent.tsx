
import { EmojiPicker } from "frimousse";

type EmojiPickerComponentProps = {
  onSelect: (emoji: string) => void;
};

export default function EmojiPickerComponent({
  onSelect,
}: EmojiPickerComponentProps) {
  return (
    <div className="w-80 rounded-xl border      bg-white p-3 shadow-lg">

      <EmojiPicker.Root
        onEmojiSelect={({ emoji }) => onSelect(emoji)}
      >
        <EmojiPicker.Search />

        <EmojiPicker.Viewport className="h-64 overflow-y-auto">

          <EmojiPicker.Loading>
            Loading...
          </EmojiPicker.Loading>

          <EmojiPicker.Empty>
            No emoji found.
          </EmojiPicker.Empty>

          <EmojiPicker.List />

        </EmojiPicker.Viewport>
      </EmojiPicker.Root>

    </div>
  );
}
